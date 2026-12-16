import members from "../types/Member"
export default function Heder(){
    return(
        <div className="my-7">
            <h1 className="font-bold text-2xl">Meet Our Team</h1>
            <p className="font-medium text-[15px] text-[#444]">Get to know the talented people behind our success. Explore their skills, roles, and availability.</p>
            <span className="font-medium text-blue-950">{`${members.length } Team Members`}</span>
        </div>
    )

}
