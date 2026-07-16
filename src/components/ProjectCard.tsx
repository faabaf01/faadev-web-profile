import React from 'react'

const ProjectCard = () => {
    const projects = [
    { title: 'Project 1', description: 'Description for project 1' },
    { title: 'Project 2', description: 'Description for project 2' },
    { title: 'Project 3', description: 'Description for project 3' },
    ]
  return (
    <div className='flex flex-row h-60 overflow-x-auto'>
      {projects.map((project, index) => (
        <div key={index} className="p-4 border rounded-lg mx-2">
          <h3 className="font-bold">{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  )
}

export default ProjectCard