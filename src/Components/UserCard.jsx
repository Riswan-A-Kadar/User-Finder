import React from 'react'
import { useDispatch, useSelector } from 'react-redux'


function UserCard({ user, index }) {

    const dispatch = useDispatch()

    const { savedUsers } = useSelector(
        state => state.savedUserReducer
    )

    const isSaved = savedUsers.some(
        item => item.login.uuid === user.login.uuid
    )

    return (

        <div className="bg-white shadow-lg rounded-xl p-5 text-center border">

            <h2 className="text-gray-500 mb-3">
                Sl. No: {index + 1}
            </h2>

            <img
                src={user.picture.large}
                alt={user.name.first}
                className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-blue-500"
            />

            <h2 className="text-xl font-bold text-gray-800">
                {user.name.first} {user.name.last}
            </h2>

            <p className="text-gray-500 text-sm mt-2 break-all">
                {user.email}
            </p>

            <p className="mt-2">
                <b>Gender:</b> {user.gender}
            </p>

            <p>
                <b>Country:</b> {user.location.country}
            </p>

            <button
                onClick={() => dispatch(saveUser(user))}
                disabled={isSaved}
                className={`mt-4 px-6 py-2 rounded-lg text-white ${
                    isSaved
                    ? 'bg-green-600 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
            >
                {isSaved ? 'Saved' : 'Save'}
            </button>

        </div>

    )
}

export default UserCard