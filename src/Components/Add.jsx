import React, { useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addProjectAPI } from '../../Services/AllAPI';
import { toast } from 'react-toastify';
import { AddResponseContext } from '../../ContextAPI/ContextAPI';



function Add() {
    const [show, setShow] = useState(false);

    const [projectDetails, setProjectDetails] = useState({ projectID: "", projectName: "", projectManager: "", teamMembers: "", startDate: "", endDate: "", status: "", budget: "" })
    console.log(projectDetails);

    const { setAddResponse } = useContext(AddResponseContext)

    const { projectID, projectName, projectManager, teamMembers, startDate, endDate, status, budget } = projectDetails

    const handleUpload = async () => {
        if (projectID && projectName && projectManager && teamMembers && startDate && endDate && status && budget) {
            try {
                const result = await addProjectAPI(projectDetails)
                console.log(result);
                if (result.status == 200) {

                    toast.success("Project Added Successfully")
                    handleClose()
                    setAddResponse(result.data)


                }
                else if (result.status == 403) {
                    toast.error(result.response.data)
                }


            } catch (err) {
                console.log(err);

            }
        }
        else {
            toast.warning("Please Fill the form ")
        }
    }


    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    return (
        <>
            <Button variant="primary" onClick={handleShow}>
                Add Project
            </Button>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Add Project</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <input onChange={(e) => setProjectDetails({ ...projectDetails, projectID: e.target.value })} placeholder='ID' className='form-control' type="text" name="" id="" />
                    <input onChange={(e) => setProjectDetails({ ...projectDetails, projectName: e.target.value })} className='form-control mt-2 ' placeholder='Project Name' type="text" name="" id="" />
                    <input onChange={(e) => setProjectDetails({ ...projectDetails, projectManager: e.target.value })} className='form-control mt-2' placeholder='Project Manager' type="text" name="" id="" />
                    <input onChange={(e) => setProjectDetails({ ...projectDetails, teamMembers: e.target.value })} className='form-control mt-2' placeholder='Team Members' type="text" name="" id="" />
                    <span><p className='mt-2'>Start Date : <input onChange={(e) => setProjectDetails({ ...projectDetails, startDate: e.target.value })} className='form-control' type="date" name="" id="" /></p> </span>
                    <span><p className='mt-2'>End Date : <input onChange={(e) => setProjectDetails({ ...projectDetails, endDate: e.target.value })} className='form-control' type="date" name="" id="" /></p> </span>
                    <input onChange={(e) => setProjectDetails({ ...projectDetails, status: e.target.value })} className='form-control mt-2' placeholder='Status' type="text" name="" id="" />
                    <input onChange={(e) => setProjectDetails({ ...projectDetails, budget: e.target.value })} className='form-control mt-2' placeholder='Budget' type="text" name="" id="" />
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button onClick={handleUpload} variant="primary">Add</Button>
                </Modal.Footer>
            </Modal>


        </>
    )
}

export default Add