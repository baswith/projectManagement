import CommonAPI from "./CommonAPI";
import ServerURL from "./ServerURL";


// add Project

export const addProjectAPI=async(reqBody)=>{
    return await CommonAPI('POST',`${ServerURL}/add-project `,reqBody)
}

// viewAllProject 
export const viewAllProjectAPI=async()=>{
    return await CommonAPI('GET',`${ServerURL}/view`)
}

// Edit Project 
export const editProjectAPI = async(pid,reqBody)=>{
    return await CommonAPI('PUT',`${ServerURL}/edit/${pid}`,reqBody)
}

// Delete Project

export const deleteProjectAPI = async(pid)=>{
    return await CommonAPI('DELETE',`${ServerURL}/delete/${pid}`)
}