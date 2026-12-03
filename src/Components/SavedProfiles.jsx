import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { FaTrash } from 'react-icons/fa'

function SavedProfiles() { 

    const dispatch = useDispatch()

    const { savedUsers } = useSelector(
        state => state.savedUserReducer
    )

    return (

        <div className="container mx-auto px-5 py-10">

            <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
                Saved Profiles
            </h1>

            {savedUsers.length === 0 ? (

                <p className="text-center text-gray-500">
                    No saved profiles found!
                </p>

            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {savedUsers.map(user => (

                        <div
                            key={user.login.uuid}
                            className="bg-white shadow-lg rounded-xl p-6 flex items-center gap-5 border"
                        >

                            <img
                                src={user.picture.large}
                                alt={user.name.first}
                                className="w-20 h-20 rounded-full border-4 border-blue-500"
                            />

                            <div className="flex-1 min-w-0">

                                <h2 className="font-bold text-lg">
                                    {user.name.first} {user.name.last}
                                </h2>

                                <p className="text-gray-500 text-sm truncate">
                                    {user.email}
                                </p>

                                <button
                                    onClick={() => dispatch(removeUser(user.login.uuid))}
                                    className="bg-red-500 text-white px-4 py-2 rounded mt-3 hover:bg-red-600 flex items-center"
                                >
                                    <FaTrash className="me-2" />
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    )
}

export default SavedProfiles
