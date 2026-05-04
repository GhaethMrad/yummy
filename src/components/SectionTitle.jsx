
function SectionTitle({ title, p }) {
  return (
    <div className="section-title w-fit mx-auto my-[50px]">
        <h2 className="text-gray-600 duration-500 text-center mb-2.5 dark:text-white">{title}</h2>
        <p className="text-red-500 text-[30px] font-bold text-center">{p}</p>
    </div>
  )
}

export default SectionTitle