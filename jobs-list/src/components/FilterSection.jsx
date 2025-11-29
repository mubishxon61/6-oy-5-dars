import React from 'react'

function FilterSection({filteredSkills, setFilteredSkills}) {
    const deleteSkill = (s) =>{
      setFilteredSkills((prev)=>{
        return prev.filter((skill) => {
            return skill !== s;
        });
      })
    }
  return (
    <div className='container  absolute top-0 -translate-y-1/2 left-0 right-0'>
         <div className="flex items-center justify-between bg-white shadow-card rounded-[5px] py-5 px-10">
            <ul className='flex items-center gap-4 '>
                {filteredSkills.map((s) => {
                    return <li key={s} className='bg-primary-10 flex gap-2.5 cursor-pointer rounded-[5px]'>
                        <span className='pt-1.25 pb-0.75 pl-2 font-bold tracking-[-0.12px] text-primary'>{s}</span>
                        <button onClick={() => deleteSkill(s)} className='px-2.25 rounded-r-[5px] bg-primary hover:bg-secondary' type='button'>
                            <img src="./images/svg/x.svg" alt="exit icon" width={14} height={14} />
                        </button>
                    </li>
                })}
               </ul>
            <button onClick={() => setFilteredSkills([])} className='text-secondary hover:text-primary font-bold tracking-[-0.12px] hover:underline' type='button'>
                Clear
                </button>
         </div>
    </div>
  )
}

export default FilterSection