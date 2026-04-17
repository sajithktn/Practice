function UserList({ users, onDelete, onEdit}) {
    return(
        <ul>
            {users.map((user, index) => (
                <li key={index}>
                    {user}

                    <button onClick={() => onEdit(index)}>
                        Edit
                    </button>

                    <button onClick={() => onDelete(index)}>
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    );
}

export default UserList;