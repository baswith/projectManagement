import React, { useContext, useEffect, useState } from 'react'
import Add from '../Components/Add'
import Edit from '../Components/Edit'
import { deleteProjectAPI, viewAllProjectAPI } from '../../Services/AllAPI'
import { toast } from 'react-toastify'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { AddResponseContext, editResponseContext } from '../../ContextAPI/ContextAPI'






function Home() {

    const [project, setProject] = useState([])
    console.log(project);
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const { addResponse } = useContext(AddResponseContext)
    const { editResponse } = useContext(editResponseContext)

    const [deleteResponse, setDeleteRespone] = useState()


    const handleShowAllProject = async () => {
        const result = await viewAllProjectAPI()
        console.log(result);
        if (result.status == 200) {
            setProject(result.data)
        }


    }

    const handleDelete = async (id) => {
        try {
            const result = await deleteProjectAPI(id)
            console.log(result);
            if (result.status == 200) {
                toast.success("Deleted Succesfully")
                handleClose()
                setDeleteRespone(result)
            }
        }
        catch (err) {
            console.log(err);

        }





    }

    useEffect(() => {
        handleShowAllProject()
    }, [addResponse, editResponse, deleteResponse])





    return (
        <>
            <div className='d-flex justify-content-center align-items-center my-5 flex-column container-fluid'>

                <Add />

                

                <table className='table mt-5'>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Project Name</th>
                            <th>Project Manager</th>
                            <th>Team Members</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>Status</th>
                            <th>Budget</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    {
                        project.map(pro => (
                            <tbody>
                                <tr>
                                    <td>{pro.projectID}</td>
                                    <td>{pro.projectName}</td>
                                    <td>{pro.projectManager}</td>
                                    <td>{pro.teamMembers}</td>
                                    <td>{pro.startDate.split("T")[0]}</td>
                                    <td>{pro.endDate.split("T")[0]}</td>
                                    <td>{pro.status}</td>
                                    <td>{pro.budget}</td>
                                    <td><Edit pro={pro} /></td>
                                    <td>
                                        <Button variant="danger" onClick={() => handleDelete(pro.projectID)}>
                                            Delete
                                        </Button>

                                    </td>
                                </tr>
                            </tbody>
                        ))
                    }



                </table>


            </div>


        </>
    )
}

export default Home