import './index.css'
import { FcLike  } from "react-icons/fc";
import { LiaUserEditSolid } from "react-icons/lia";
import { MdOutlineDelete } from "react-icons/md";
import { IoCallOutline,IoEarth  } from "react-icons/io5";
//import { FaRegAddressCard } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";

const User = (props) => {
    const { user } = props
    console.log(user)
    return (
        <>

            <div className="grid">

                <img
                    src={`https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`}
                    alt={user.username}
                    className="avatar"
                />
                <h2>{user.name}</h2>
                <p><TfiEmail/> {user.email}</p>
                <p><IoCallOutline /> {user.phone}</p>
                <p><IoEarth/> {user.website}</p>
                <p>
                    <strong>Address:</strong>{" "}
                    {`${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`}
                </p>
                <p><strong>Company:</strong> {user.company.name}</p>
                <div className="button-row">
                    <button>  <FcLike  /></button>
                    <button>   <LiaUserEditSolid/></button>
                    <button>  <MdOutlineDelete/></button>
                </div>

            </div>
        </>
    )
}

export default User








