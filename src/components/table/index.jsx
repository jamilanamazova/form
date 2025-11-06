import React from 'react'

const Table = ({ list, setList }) => {
    const deleteUser = (param) => {
        setList(list.filter(userinfo => userinfo.email !== param))
    }

    return (
        <table>
            <thead>
                <tr>
                    <th>Full Name</th>
                    <th>Company</th>
                    <th>Email</th>
                    <th>Message</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    list.map(userInfo => <tr
                        className='bg-[#f6f7fc]'
                        key={userInfo.email}
                    >
                        <td className="py-[10px] px-[20px]">{userInfo.firstName} {userInfo.lastName}</td>
                        <td className="py-[10px] px-[20px]">{userInfo.company}</td>
                        <td className="py-[10px] px-[20px]">{userInfo.email}</td>
                        <td className="py-[10px] px-[20px]">{userInfo.message}</td>
                        <td className="py-[10px] px-[20px]">
                            <button
                                className='py-[5px] px-[15px] bg-[#265abc] text-[#fff] me-[10px]'
                                onClick={() => deleteUser(userInfo.email)}
                            >
                                delete
                            </button>
                            <button
                                className='py-[5px] px-[15px] bg-[#265abc] text-[#fff] '
                            >
                                edit
                            </button>
                        </td>
                    </tr>)
                }
            </tbody>
        </table>
    )
}

export default Table