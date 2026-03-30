import React, { useEffect, useState, useCallback } from 'react'
import { deleteEmployee, listEmployees } from '../service/EmployeeService'
import { getAllDepartments } from '../service/DepartmentService';
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

const ListEmployeeComponents = () => {
    const [employees, setEmployees] = useState([])
    const [departments, setDepartments] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [filterDept, setFilterDept] = useState('All')
    
    // Pagination States
    const [currentPage, setCurrentPage] = useState(1)
    const [recordsPerPage] = useState(8) // Ek page par 8 employees
    
    const [selectedEmployee, setSelectedEmployee] = useState(null)
    const [showModal, setShowModal] = useState(false)

    const navigator = useNavigate()
    const token = localStorage.getItem("token")

    const fetchAllData = useCallback(() => {
        listEmployees().then((res) => setEmployees(res.data)).catch(err => console.error(err))
        getAllDepartments().then((res) => setDepartments(res.data)).catch(err => console.error(err))
    }, [])

    useEffect(() => {
        if(!token) navigator('/login'); else fetchAllData()
    }, [token, fetchAllData, navigator])

    const handleView = (emp) => { setSelectedEmployee(emp); setShowModal(true); }

    const removeEmployee = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "This will permanently delete the record!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc3545",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                deleteEmployee(id).then(() => {
                    Swal.fire("Deleted!", "Record removed successfully.", "success")
                    fetchAllData()
                })
            }
        })
    }

    // Filter Logic
    const filteredEmployees = employees.filter((val) => {
        const fullName = `${val.firstName} ${val.lastName}`.toLowerCase()
        const matchesSearch = fullName.includes(searchTerm.toLowerCase())
        const empDeptId = val.departmentId || val.department?.id
        const matchesDept = filterDept === 'All' || String(empDeptId) === String(filterDept)
        return matchesSearch && matchesDept
    })

    // 🌟 PAGINATION LOGIC 🌟
    const indexOfLastRecord = currentPage * recordsPerPage
    const indexOfFirstRecord = indexOfLastRecord - recordsPerPage
    const currentRecords = filteredEmployees.slice(indexOfFirstRecord, indexOfLastRecord)
    
    const nPages = Math.ceil(filteredEmployees.length / recordsPerPage)
    const pageNumbers = [...Array(nPages + 1).keys()].slice(1)

    const nextPage = () => { if (currentPage !== nPages) setCurrentPage(currentPage + 1) }
    const prevPage = () => { if (currentPage !== 1) setCurrentPage(currentPage - 1) }


    // 🌟 NAVU FEATURE: Export to Excel (CSV)
    const exportToCSV = () => {
        const headers = "Sr. No,First Name,Last Name,Email\n";
        const csvData = filteredEmployees.map((emp, index) => {
            return `${index + 1},${emp.firstName},${emp.lastName},${emp.email}`;
        }).join("\n");

        const blob = new Blob([headers + csvData], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'EMS_Employee_Report.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    return (
        <div className='container-fluid px-4 py-3 bg-dark min-vh-100 text-white'>
            <h2 className='text-center mb-4 fw-bold'>📊 EMS Analytics Dashboard</h2>
            
            <div className='row mb-4'>
                <div className='col-md-4 mb-3 text-center'><div className='card bg-primary text-white shadow py-3 rounded-4'><h6>TOTAL STAFF</h6><h2>{employees.length}</h2></div></div>
                <div className='col-md-4 mb-3 text-center'><div className='card bg-success text-white shadow py-3 rounded-4'><h6>DEPARTMENTS</h6><h2>{departments.length}</h2></div></div>
                <div className='col-md-4 mb-3 text-center'><div className='card bg-info text-white shadow py-3 rounded-4'><h6>FILTERED</h6><h2>{filteredEmployees.length}</h2></div></div>
            </div>

            <div className='row'>
                <div className='col-lg-3'>
                    <div className='card shadow mb-4 bg-secondary bg-opacity-25 rounded-4 p-3 border-0'>
                        <h5 className='fw-bold mb-3 text-info'>Filters</h5>
                        <input type="text" className='form-control mb-3' placeholder='Search...' onChange={(e) => {setSearchTerm(e.target.value); setCurrentPage(1)}} />
                        <select className='form-select' value={filterDept} onChange={(e) => {setFilterDept(e.target.value); setCurrentPage(1)}}>
                            <option value="All">All Departments</option>
                            {departments.map(d => <option key={d.id} value={d.id}>{d.departmentName}</option>)}
                        </select>
                    </div>

                    <div className='card shadow p-3 bg-secondary bg-opacity-25 rounded-4 border-0'>
                        <h6 className='fw-bold text-center mb-3 text-muted small'>DEPT OVERVIEW</h6>
                        {departments.map(d => (
                            <div key={d.id} className="d-flex justify-content-between mb-2 p-2 border-bottom border-secondary">
                                <span className="small">{d.departmentName}</span>
                                <span className="badge bg-primary">{employees.filter(e => String(e.departmentId || e.department?.id) === String(d.id)).length}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className='col-lg-9'>
                    
                    {/* 🌟 AHIYA BANNE BUTTONS SATHE MUKI DIDHA CHE 🌟 */}
                    <div className="d-flex mb-3">
                        <button className='btn btn-primary fw-bold rounded-pill px-4 me-2' onClick={() => navigator('/add-employee')}>
                            + Add Employee
                        </button>
                        <button className='btn btn-success fw-bold rounded-pill px-4' onClick={exportToCSV}>
                            📥 Download Excel
                        </button>
                    </div>
                    
                    <div className='card shadow border-0 rounded-4 overflow-hidden mb-3'>
                        <table className='table table-dark table-hover mb-0'>
                            <thead className='text-center small'>
                                <tr><th>Sr.</th><th>Name</th><th>Department</th><th>Actions</th></tr>
                            </thead>
                            <tbody className='text-center'>
                                {currentRecords.length > 0 ? currentRecords.map((emp, index) => (
                                    <tr key={emp.id}>
                                        <td>{indexOfFirstRecord + index + 1}</td>
                                        <td className='text-start'>{emp.firstName} {emp.lastName}</td>
                                        <td>
                                            <span className='badge bg-outline-info border'>
                                                {departments.find(d => String(d.id) === String(emp.departmentId || emp.department?.id))?.departmentName || "General"}
                                            </span>
                                        </td>
                                        <td>
                                            <button className='btn btn-sm btn-info me-2' onClick={() => handleView(emp)}>View</button>
                                            <button className='btn btn-sm btn-primary me-2' onClick={() => navigator(`/edit-employee/${emp.id}`)}>Edit</button>
                                            <button className='btn btn-sm btn-danger' onClick={() => removeEmployee(emp.id)}>Delete</button>
                                        </td>
                                    </tr>
                                )) : <tr><td colSpan="4" className="text-center text-muted py-4">No employees found!</td></tr>}
                            </tbody>
                        </table>
                    </div>

                    {/* 🌟 PAGINATION BUTTONS UI 🌟 */}
                    {nPages > 1 && (
                        <nav className='d-flex justify-content-center mt-3'>
                            <ul className='pagination pagination-sm'>
                                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                    <button className='page-link bg-dark text-white border-secondary' onClick={prevPage}>Previous</button>
                                </li>
                                {pageNumbers.map(pgNumber => (
                                    <li key={pgNumber} className={`page-item ${currentPage === pgNumber ? 'active' : ''}`}>
                                        <button 
                                            className={`page-link border-secondary ${currentPage === pgNumber ? 'bg-primary text-white fw-bold' : 'bg-dark text-white'}`} 
                                            onClick={() => setCurrentPage(pgNumber)}
                                        >
                                            {pgNumber}
                                        </button>
                                    </li>
                                ))}
                                <li className={`page-item ${currentPage === nPages ? 'disabled' : ''}`}>
                                    <button className='page-link bg-dark text-white border-secondary' onClick={nextPage}>Next</button>
                                </li>
                            </ul>
                        </nav>
                    )}

                </div>
            </div>

            {/* View Modal */}
            {showModal && selectedEmployee && (
                <div className="modal d-block" style={{backgroundColor: 'rgba(0,0,0,0.9)'}}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content bg-dark border border-secondary text-white">
                            <div className="modal-header border-0 bg-primary"><h5 className="modal-title">Employee Details</h5></div>
                            <div className="modal-body">
                                <p><strong>Name:</strong> {selectedEmployee.firstName} {selectedEmployee.lastName}</p>
                                <p><strong>Email:</strong> {selectedEmployee.email}</p>
                                <p><strong>Dept:</strong> {departments.find(d => String(d.id) === String(selectedEmployee.departmentId || selectedEmployee.department?.id))?.departmentName || "N/A"}</p>
                            </div>
                            <div className="modal-footer border-0"><button className="btn btn-primary w-100" onClick={() => setShowModal(false)}>Close</button></div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
export default ListEmployeeComponents