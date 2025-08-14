import { routeTypes, JobCardProps } from "./types"

export const routes: routeTypes[] = [
    {id: 1, name: "Browse Jobs", path: "/jobs"},
    {id: 2, name: "Post a Job", path: "/postjob"},
    {id: 3, name: "Dashboard", path: "dashboard"},
    {id: 4, name: "Sign In", path: "/sign-in"}
]

export const job_card: JobCardProps[] = [
    {
        title: 'Front-end Developer',
        company: 'Google',
        location: 'Salam 7ay Shari3 reda',
        requirments: 'React, Go, Next.js, JS'
    },
    {
        title: 'Back-end Developer',
        company: 'Facebook',
        location: 'Cairo, Egypt',
        requirments: 'Node.js, Express, MongoDB'
    },
    {
        title: 'Full Stack Developer',
        company: 'Amazon',
        location: 'Giza, Egypt',
        requirments: 'React, Node.js, AWS'
    },
    {
        title: "UI/UX Designer",
        company: "Adobe",
        location: "Canada",
        requirments: "Figma, Sketch, Adobe XD"
    }
]