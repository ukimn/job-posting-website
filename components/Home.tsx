import React from 'react'
import { Button } from './ui/button'
import JobCard from './JobCard'
import { job_card } from '@/lib/data'

const MainScreen = () => {
    return (
        <div className='m-7 h-screen flex flex-col'>
            <div className='bg-white rounded-md flex justify-center flex-col space-y-3 items-center py-25 px-8 shadow-md'>
                <h1 className='text-4xl font-semibold'>Find Your Dream Job</h1>
                <p className='text-gray-400'>Discover thousands of job opportunities with top companies</p>
                <Button className='mt-3 bg-indigo-700 hover:bg-indigo-500 transition-colors duration-150'>Browse a Job</Button>
            </div>
            <div className='flex items-start flex-col space-y-2'>
                <h1 className='text-2xl font-semibold mt-14 text-gray-900'>Recent Jobs</h1>
                <div className='w-full flex items-center gap-5'>
                    {job_card.map((job, index) => (
                        <JobCard key={index} title={job.title} company={job.company} requirments={job.requirments} location={job.location} />
                    ))}
                </div>
            </div>
            <h1 className='text-xl text-center mt-5 mb-7 text-indigo-600'>View More Jobs →</h1>
        </div>
    )
}

export default MainScreen