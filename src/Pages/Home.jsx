import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import UserCard from '../Components/UserCard';

import { FaUserPlus, FaTrash } from 'react-icons/fa'

function Home() {

    const dispatch = useDispatch()

    const { allUsers, loading, error } = useSelector(
        state => state.userReducer
    )

    return (

        <div className="container mx-auto px-5 py-10">

            <div className="text-center mb-10">

                <h1 className="text-4xl font-bold text-blue-600 mb-3">
                    Random User Generator
                </h1>

                <p className="text-gray-500">
                    Generate and manage random user profiles
                </p>

                <div className="flex justify-center gap-4 mt-6 flex-wrap">

                    <button
                        onClick={() => dispatch(fetchRandomUser())}
                        disabled={loading}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center hover:bg-blue-700 disabled:opacity-50"
                    >
                        <FaUserPlus className="me-2" />
                        {loading ? 'Generating...' : 'Generate Random User'}
                    </button>

                    <button
                        onClick={() => dispatch(clearUsers())}
                        className="bg-red-500 text-white px-6 py-3 rounded-lg flex items-center hover:bg-red-600"
                    >
                        <FaTrash className="me-2" />
                        Clear Users
                    </button>

                </div>

            </div>

            {error && (
                <p className="text-center text-red-500">{error}</p>
            )}

            {allUsers.length === 0 && !loading && (
                <p className="text-center text-gray-500">
                    No users generated. Click Generate Random User!
                </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                {allUsers.map((user, index) => (

                    <UserCard
                        key={user.login.uuid}
                        user={user}
                        index={index}
                    />

                ))}

            </div>

        </div>

    )
}

export default Home