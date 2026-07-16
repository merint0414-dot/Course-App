import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewCourse = () => {
    const [data, changeData] = useState([])
    const fetchData = () => {
        axios.get(" https://host-demo-app.onrender.com/api/courses")
            .then(
                (response) => {
                    changeData(response.data)
                }
            )
            .catch(
                (error) => {
                    console.log(error)
                }
            )
    }
    useEffect(
        () => {
            fetchData()
        }, [])
    return (
        <div>
            <NavigationBar />
            <div className="container mt-4">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white text-center">
                        <h3>View All Courses</h3>
                    </div>

                    <div className="card-body">

                        <div className="row">
                            {data.map(
                                (value, index) => {
                                    return (
                                        <div
                                            className="col-12 col-sm-6 col-md-6 col-lg-4 mb-4"
                                            key={index}
                                        >

                                            <div className="card h-100 shadow-sm border-primary">

                                                <div className="card-body">

                                                    <h5 className="card-title text-primary">
                                                        {value.course_name}
                                                    </h5>

                                                    <p>
                                                        <strong>Duration :</strong> {value.duration}
                                                    </p>

                                                    <p>
                                                        <strong>Fee :</strong> ₹ {value.fee}
                                                    </p>

                                                    <p>
                                                        <strong>Mode :</strong> {value.mode}
                                                    </p>

                                                    <p>
                                                        <strong>Trainer :</strong> {value.trainer}
                                                    </p>

                                                    <p>
                                                        <strong>Created At :</strong><br />
                                                        {value.created_at}
                                                    </p>

                                                </div>

                                            </div>

                                        </div>
                                    )
                                }
                            )}


                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default ViewCourse