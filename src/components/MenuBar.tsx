import React from 'react'

const MenuBar = () => {
  const menuItems = ['About', 'Skills', 'Experience', 'Projects', 'Education'];
  return (
    <>
    <div className="flex flex-row gap-4 text-gray-400">
      {menuItems.map((item) => (
        <div key={item} className="hover:text-gray-100 hover:font-semibold transition-all duration-200 ease-out hover:scale-105 px-4 py-2 cursor-pointer">
          {item}
        </div>
      ))}
    </div>
    </>
  )
}

export default MenuBar