import { useEffect, useState } from "react";
import axios from "axios";
import { getToken } from "../utils/Auth";

export function useTicketMeta(){
    const [staff, setStaff] = useState([]);
    const [tickets, setTickets] = useState([]);
    const [isloading,setIsLoading] = useState(true);

    const [currentPage,setCurrentPage]=useState(1);
    const [totalPage,setTotalPage]=useState(1);

    useEffect(()=>{
        async function fetchStaff(){
            const token = getToken();

            const header = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };

            try{
                const [staffRes,ticketsRes] = await axios.all([
                        axios.get("http://127.0.0.1:8000/api/users",header),
                        axios.get(`http://127.0.0.1:8000/api/tickets?page=${currentPage}`,header)
                ]);
                setStaff(staffRes.data);

                //Tickets Variable
                setTickets(ticketsRes.data.data);
                setTotalPage(ticketsRes.data.last_page);
                setIsLoading(false);
            }catch(error){
                console.error("Error fetching ticket metadata with axios:", error);
            }
        }

        fetchStaff();
    },[currentPage]);

    return {staff,tickets,isloading,currentPage,setCurrentPage,totalPage};
};