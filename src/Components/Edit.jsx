import React, { useContext } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { editProjectAPI } from '../../Services/AllAPI';
import { toast } from 'react-toastify';
import { editResponseContext } from '../../ContextAPI/ContextAPI';



function Edit({ pro }) {
    const [show, setShow] = useState(false);

    const [projectDetails, setProjectDetails] = useState({ projectID: pro.projectID, projectName: pro.projectName, projectManager: pro.projectManager, teamMembers: pro.teamMembers, startDate: pro.startDate.split("T")[0], endDate: pro.endDate.split("T")[0], status: pro.status, budget: pro.budget })
    console.log(projectDetails);

    const{setEditResponse}=useContext(editResponseContext)

    const { projectID, projectName, projectManager, teamMembers, startDate, endDate, status, budget } = projectDetails

    const handleUpdate = async (pid) => {


        if (projectID&& projectName&& projectManager&& teamMembers&& startDate&& endDate&&status&& budget){
            try{
                const result=await editProjectAPI(pid,projectDetails)
                console.log(result);
                if(result.status==200){
                    toast.success("Updated Successfully")
                    handleClose()
                    setEditResponse(result)
                }
                

            }
            catch(err){
                console.log(err);
                
            }
        }
        else{
            toast.warning("Please fill the form")
        }
    }


    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    return (
        <>
            <Button variant="primary" onClick={handleShow}>
                Edit Project
            </Button>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Edit Project</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <input value={projectDetails.projectID} onChange={(e) => setProjectDetails({ ...projectDetails, projectID: e.target.value })} className='form-control' placeholder='ID' type="text" name="" id="" />
                    <input value={projectDetails.projectName} onChange={(e) => setProjectDetails({ ...projectDetails, projectName: e.target.value })} className='form-control ' placeholder='Project Name' type="text" name="" id="" />
                    <input value={projectDetails.projectManager} onChange={(e) => setProjectDetails({ ...projectDetails, projectManager: e.target.value })} className='form-control mt-2' placeholder='Project Manager' type="text" name="" id="" />
                    <input value={projectDetails.teamMembers} onChange={(e) => setProjectDetails({ ...projectDetails, teamMembers: e.target.value })} className='form-control mt-2' placeholder='Team Members' type="text" name="" id="" />
                    <span><p className='mt-2'>Start Date : <input value={projectDetails.startDate} onChange={(e) => setProjectDetails({ ...projectDetails, startDate: e.target.value })} className='form-control' type="date" name="" id="" /></p> </span>
                    <span><p className='mt-2'>End Date : <input value={projectDetails.endDate} onChange={(e) => setProjectDetails({ ...projectDetails, endDate: e.target.value })} className='form-control' type="date" name="" id="" /></p> </span>
                    <input value={projectDetails.status} onChange={(e) => setProjectDetails({ ...projectDetails, status: e.target.value })} className='form-control mt-2' placeholder='Status' type="text" name="" id="" />
                    <input value={projectDetails.budget} onChange={(e) => setProjectDetails({ ...projectDetails, budget: e.target.value })} className='form-control mt-2' placeholder='Budget' type="text" name="" id="" />
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button onClick={()=>handleUpdate(pro.projectID)} variant="primary">Update</Button>
                </Modal.Footer>
            </Modal>


        </>
    )
}

export default Edit