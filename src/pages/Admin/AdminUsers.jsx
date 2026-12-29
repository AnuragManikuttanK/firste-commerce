import { useEffect,useState } from "react";
import {getUsers,updateUserStatus} from "../../services/userService";
import "../../styles/Admin/AdminUsers.css";
function AdminUsers(){
    const [users,setUsers]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [search,setSearch]=useState("");
    const [currentPage,setCurrentPage]=useState(1);
    const [usersPerPage,setUsersPerPage]=useState(5);
    const [selectedUser,setSelectedUser]=useState(null);
    const [statusFilter,setStatusFilter]=useState("all");
    useEffect(()=>{
        const fetchUsers=async()=>{
            try{
                const data=await getUsers();
                setUsers(data);
            }catch(error){
                setError("Failed to load users");
            }finally{ 
                setLoading(false);
            }
        };
        fetchUsers();
    },[]);
    const handleToggleBlock = async (user)=>{
        try{
            const updateUser = await updateUserStatus(
                   user.id,
                   !user.isBlocked
            );
            setUsers((prevUsers)=>prevUsers.map((item)=>item.id===user.id ? updateUser : item));
            if(selectedUser?.id===user.id){
                setSelectedUser(updateUser);
            }
        }catch(error){
            console.log("Failed to update user status",error);
        }
    }
    const filteredUsers=users.filter((user)=>{
        const  searchValue = search.toLowerCase();
        const matchesSearch=
          user.name?.toLowerCase().includes(searchValue) ||
          user.email?.toLowerCase().includes(searchValue);

          const matchesStatus = 
             statusFilter === "all" ||
             (statusFilter === "active" && user.isBlocked !==true) ||
             (statusFilter === "blocked" && user.isBlocked === true);
             return matchesSearch && matchesStatus;
           });
        const indexOfLastUser=currentPage * usersPerPage;
        const indexOfFirstUser=indexOfLastUser - usersPerPage;
        const currentUsers= filteredUsers.slice(indexOfFirstUser,indexOfLastUser);
        const totalPages = Math.ceil(filteredUsers.length/usersPerPage);
    if(loading) return <p>Loading users...</p>;
    if(error) return <p>{error}</p>;

    return(
        <div className="admin-users">
            <div className="admin-users-header">
                <h2>Users Management</h2>
                <p>Total Users: {filteredUsers.length}</p>
            </div>
            <div className="admin-users-toolbar">
            <div className="admin-users-search">
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e)=>{
                        setSearch(e.target.value)
                        setCurrentPage(1)}}
                    />
            </div>
            <div className="admin-users-filter">
                <select
                   value={statusFilter}
                   onChange={(e)=>{
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                   }}
                   >
                    <option value="all">All Users</option>
                    <option value="active">Active Users</option>
                    <option value="blocked">Blocked Users</option>
                   </select>
            </div>
            </div>
            <div className="admin-users-table">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentUsers.length===0 ? (
                            <tr>
                                <td colSpan="5">No users found</td>
                            </tr>
                        ):(
                        currentUsers.map((user)=>(
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    {user.isBlocked ? "Blocked" : "Active"}
                                </td>
                                <td>
                                    {/* <button onClick={()=>setSelectedUser(user)}>View Details</button> */}
                                    <button onClick={()=>handleToggleBlock(user)}>{user.isBlocked ? "Unblock" : "Block"}</button>
                                </td>
                            </tr>
                        )))}
                    </tbody>
                </table>
            </div>
            <div className="admin-users-footer">
                <div className="admin-users-rows">
                    <label>Rows per page:</label>
                    <select
                        value={usersPerPage}
                        onChange={(e)=>{
                              setUsersPerPage(Number(e.target.value));
                              setCurrentPage(1);
                        }}>
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                        </select>
                </div>
                <div className="admin-users-pagination">
                    <button
                        disabled={currentPage===1}
                        onClick={()=>setCurrentPage(currentPage-1)}>Previous</button>
                        <span>
                            Page {currentPage} of {totalPages || 1}
                        </span>
                        <button
                            disabled={currentPage===totalPages || totalPages===0}
                            onClick={()=>setCurrentPage(currentPage+1)}>Next</button>
                </div>
            </div>
            {selectedUser && (
                <div
                   className="user-modal-overlay"
                   onClick={()=>setSelectedUser(null)}>
                    <div className="user-details-modal"
                         onClick={(e)=>e.stopPropagation()}>
                            <div className="user-modal-header">
                                <h3>User Details</h3>
                                <button onClick={()=>setSelectedUser(null)}>×</button>
                            </div>
                            <div className="user-modal-body">
                                <p><strong>ID:</strong>{selectedUser.id}</p>
                                <p><strong>Name:</strong>{selectedUser.name || "N/A"}</p>
                                <p><strong>Email:</strong>{selectedUser.email || "N/A"}</p>
                                <p><strong>Phone:</strong>{selectedUser.phone || "N/A"}</p>
                                <p><strong>Address:</strong>{selectedUser.address || "N/A"}</p>
                                <p><strong>City:</strong>{selectedUser.city || "N/A"}</p>
                                <p><strong>Pincode:</strong>{selectedUser.pincode || "N/A"}</p>
                                <p><strong>Status:</strong>{selectedUser.isBlocked ? "Blocked" : "Active"}</p>
                            </div>
                            <button onClick={()=>setSelectedUser(null)}>Close</button>
                         </div>
                   </div>
            )}
        </div>
    )
}
export default AdminUsers;