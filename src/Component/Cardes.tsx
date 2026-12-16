
type Member = {
    id: number;
    name: string;
    role: string;
    image: string;
    skills: string[];
    isAvailable: boolean;
    bio?: string;
};
export default function Cardes({ name, role, skills, isAvailable, bio }: Member) {
    return (
        <div className=" rounded py-3 px-2 shadow-md bg-white">
            <div className="flex justify-between items-center">
                <h3 className="text-[23px] font-semibold">{name}</h3>
                <span className={` rounded-full py-1 px-2 border font-medium ${isAvailable ? "border-green-500 text-green-900 bg-green-300" : "border-red-500 text-red-900 bg-red-300 "}`}>{isAvailable ? 'Available' : 'Not available'}</span>
            </div>
            <span className="text-[15px] font-medium"> {role}</span>
            <div className="flex  mt-2 flex-col gap-2">
                <p className="text-[15px] font-bold">{skills.join(" . ")}</p>
                <p className="text-[#444]">{bio}</p>
            </div>
        </div>
    )

}
