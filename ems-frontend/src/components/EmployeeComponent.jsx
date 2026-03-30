import React, { useState, useEffect } from 'react';
import { createEmployee, getEmployee, updateEmployee } from '../service/EmployeeService';
import { getAllDepartments } from '../service/DepartmentService';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';

const EmployeeComponent = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [departmentId, setDepartmentId] = useState('');
    const [departments, setDepartments] = useState([]);

    // 🌟 Error State for Validation
    const [errors, setErrors] = useState({
        firstName: '',
        lastName: '',
        email: '',
        department: ''
    });

    const { id } = useParams();
    const navigator = useNavigate();

    useEffect(() => {
        getAllDepartments().then(res => setDepartments(res.data));

        if (id) {
            getEmployee(id).then(res => {
                setFirstName(res.data.firstName);
                setLastName(res.data.lastName);
                setEmail(res.data.email);
                setDepartmentId(res.data.departmentId);
            }).catch(err => console.error(err));
        }
    }, [id]);

    // 🌟 1. VALIDATE FORM FUNCTION (Fixed & Used)
    function validateForm() {
        let valid = true;
        const errorsCopy = { ...errors };

        if (firstName.trim()) { errorsCopy.firstName = ''; } else { errorsCopy.firstName = 'First name is required'; valid = false; }
        if (lastName.trim()) { errorsCopy.lastName = ''; } else { errorsCopy.lastName = 'Last name is required'; valid = false; }
        if (email.trim()) { errorsCopy.email = ''; } else { errorsCopy.email = 'Email is required'; valid = false; }
        if (departmentId) { errorsCopy.department = ''; } else { errorsCopy.department = 'Please select department'; valid = false; }

        setErrors(errorsCopy);
        return valid;
    }

    // 🌟 2. SAVE OR UPDATE LOGIC
    const saveOrUpdateEmployee = (e) => {
        e.preventDefault();

        // VALIDATION CALL KARVU JAROORI CHHE
        if (validateForm()) {
            const employee = { firstName, lastName, email, departmentId };

            if (id) {
                // EDIT MODE
                updateEmployee(id, employee).then(() => {
                    Swal.fire('Updated!', 'Employee data updated successfully', 'success');
                    navigator('/employees');
                }).catch(err => console.error(err));
            } else {
                // ADD MODE
                createEmployee(employee).then(() => {
                    Swal.fire('Saved!', 'New employee added successfully', 'success');
                    navigator('/employees');
                }).catch(err => console.error(err));
            }
        }
    }

    return (
        <div className='container mt-5'>
            <div className='card col-md-6 offset-md-3 bg-dark text-white shadow rounded-4 p-4 border-info'>
                <h2 className='text-center text-info mb-4'>{id ? 'Update Employee' : 'Add Employee'}</h2>
                <form>
                    <div className='mb-3'>
                        <label className='form-label'>First Name:</label>
                        <input type='text' className={`form-control bg-secondary text-white border-0 ${errors.firstName ? 'is-invalid' : ''}`} 
                            value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                        {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
                    </div>

                    <div className='mb-3'>
                        <label className='form-label'>Last Name:</label>
                        <input type='text' className={`form-control bg-secondary text-white border-0 ${errors.lastName ? 'is-invalid' : ''}`} 
                            value={lastName} onChange={(e) => setLastName(e.target.value)} />
                        {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
                    </div>

                    <div className='mb-3'>
                        <label className='form-label'>Email:</label>
                        <input type='email' className={`form-control bg-secondary text-white border-0 ${errors.email ? 'is-invalid' : ''}`} 
                            value={email} onChange={(e) => setEmail(e.target.value)} />
                        {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                    </div>

                    <div className='mb-3'>
                        <label className='form-label'>Select Department:</label>
                        <select className={`form-select bg-secondary text-white border-0 ${errors.department ? 'is-invalid' : ''}`} 
                            value={departmentId} onChange={(e) => setDepartmentId(e.target.value)}>
                            <option value="">Choose Department</option>
                            {departments.map(d => <option key={d.id} value={d.id}>{d.departmentName}</option>)}
                        </select>
                        {errors.department && <div className='invalid-feedback'>{errors.department}</div>}
                    </div>

                    <button className='btn btn-info w-100 fw-bold rounded-pill mt-3' onClick={saveOrUpdateEmployee}>SUBMIT</button>
                </form>
            </div>
        </div>
    );
};

export default EmployeeComponent;