import React from 'react'
import { Link } from 'react-router-dom'
import { FaUsers, FaBookmark } from 'react-icons/fa'
import { useSelector } from 'react-redux'

function Header() {

    const { savedUsers } = useSelector(
        state => state.savedUserReducer
    )

    return (
        <nav className="bg-blue-600 text-white p-4 shadow-lg">

            <div className="container mx-auto flex justify-between items-center">

                <Link to="/" className="text-2xl font-bold flex items-center">
                    <FaUsers className="me-2" />
                    UserHub
                </Link>

                <div className="flex gap-6 items-center">

                    <Link to="/" className="hover:text-yellow-300">
                        Home
                    </Link>

                    <Link to="/saved-profiles"
                        className="flex items-center hover:text-yellow-300">

                        <FaBookmark className="me-2" />
                        Saved Profiles

                        <span className="bg-red-500 rounded-full px-2 ms-2 text-sm">
                            {savedUsers.length}
                        </span>

                    </Link>

                </div>

            </div>

        </nav>
    )
}

export default Header