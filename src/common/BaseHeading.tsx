type BaseHeadingProps = {
    title?: string
    description?: string
}

const BaseHeading = ({title, description} : BaseHeadingProps) => {
  return (
    <div className="">
      <h1 className="text-xl md:text-[32px] text-black mb-3 font-semibold">{title}</h1>
      <p className="text-pcolor-gray text-sm md:text-[16px]">{description}</p>
    </div>
  )
}

export default BaseHeading;