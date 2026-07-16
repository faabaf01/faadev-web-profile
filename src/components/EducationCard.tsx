import React from 'react'

const EducationCard = () => {
  const educationItems = [
    { institution: 'University A', degree: 'B.Sc. in Computer Science', year: '2020', description: 'Specialized in Data Structures and Algorithms' },
    { institution: 'University B', degree: 'M.Sc. in Software Engineering', year: '2022', description: 'Focus on Web Development and Mobile Applications' },
    { institution: 'University C', degree: 'Ph.D. in Artificial Intelligence', year: '2025', description: 'Research in Machine Learning and Neural Networks' },
  ];

  return (
    <div>
      {educationItems.map((item, index) => (
        <div key={index} className="p-4 border rounded-lg my-4">
          <span className='flex flex-row justify-between'>
          <h3 className="font-bold">{item.institution}</h3>
          <p>{item.year}</p>
          </span>
          <p>{item.degree}</p>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  )
}

export default EducationCard