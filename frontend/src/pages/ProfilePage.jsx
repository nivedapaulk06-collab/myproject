
import React, {useState} from 'react'
import { useAuthStore } from '../store/authStore'
import '../styles/pages.css'

function ProfilePage() {

  const user = useAuthStore((state)=>state.user)

  const [image,setImage] = useState(localStorage.getItem(`profileImage_${user?.id}`) || 
  "https://cdn-icons-png.flaticon.com/512/149/149071.png")


  const savedProfile = JSON.parse(
  localStorage.getItem(`userProfile_${user?.id}`)
  )

  const [phone,setPhone] = useState(
  savedProfile?.phone || ""
  )

  const [location,setLocation] = useState(
  savedProfile?.location || ""
  )

  const [editMode,setEditMode]=useState(false)
  


// get saved dashboard data
  // save image
  const handleImage=(e)=>{

  const file=e.target.files[0]

  if(file){

  const reader = new FileReader()

  reader.onloadend = () => {

  setImage(reader.result)

  localStorage.setItem(`profileImage_${user?.id}`,reader.result)
  }

  reader.readAsDataURL(file)
  }}



  return (

    <div className="profile-page">

      <div className="profile-container">


        <div className="profile-header">


          <div className="profile-image">

            <img
            src={
              image ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            />

            <label>
              Change Photo
              <input 
              type="file"
              hidden
              onChange={handleImage}
              />
            </label>

          </div>


          <div>

          <h1>{user?.name}</h1>

          <p>
          <b>Role:</b> {user?.role}
          </p>

          </div>


        </div>



        <div className="profile-section">

        <h2>Personal Details</h2>

        <p>
        <b>Email:</b> {user?.email}
        </p>

        {
        editMode ?

        <input
        value={phone}
        onChange={(e)=>setPhone(e.target.value)}
        placeholder="Phone"
        />

        :

        <p>
        <b>Phone:</b> {phone || "Add phone number"}
        </p>
        }

        {
        editMode ?

        <input
        value={location}
        onChange={(e)=>setLocation(e.target.value)}
        placeholder="Location"
        />

        :

        <p>
        <b>Location:</b> {location || "Add location"}
        </p>

        }

        {
        editMode &&

        <button
        onClick={()=>{

        const updated={
        phone,
        location
        }

        localStorage.setItem(`userProfile_${user.id}`,JSON.stringify(updated))

        setEditMode(false)

        alert("Profile updated")

        }}

        >
        Save Changes
        </button>

      }

        <button 
        className="edit-profile-btn"
        onClick={()=>setEditMode(!editMode)}
        >
        Edit Profile
        </button>

        </div>


      </div>

    </div>

  )

}


export default ProfilePage