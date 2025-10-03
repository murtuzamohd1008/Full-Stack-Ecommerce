
import { useContext, useEffect } from "react"
import { contextData } from '../contextApi/ContextApi.jsx'
import axios from "axios";
import { useDispatch, useSelector } from 'react-redux'
import { setCurrentUser } from "../redux/userSlice.js";

// export const fetchcurrentuser = async () => {
//     const { SERVER_URL } = useContext(contextData);
//     const dispatch = useDispatch()
//     const { currentUser } = useSelector((state) => state.user)
//     try {
//         let result = await axios.get(SERVER_URL + '/getcurrentuser', {
//             withCredentials: true
//         })
//         console.log(result)
//         dispatch(setCurrentUser(result.data))

//     } catch (error) {
//         console.log(error)
//     }
// }
// useEffect(() => {
//     fetchcurrentuser()
// }, [])


