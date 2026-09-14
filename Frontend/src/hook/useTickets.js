import { useEffect, useState } from "react";
import { ticketService } from "../services/ticketService";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
export  function useTickets() {
  const [Ticket, setTicket] = useState(null);
  const [Loading, setLoading] = useState(false);
  const [CountStatus,setCountStatus] = useState({All:0,Open:0,Closed:0,InProgress:0});
  const navigate = useNavigate();

  useEffect(()=>{
    async function CountStatus(){
      try{
        setLoading(true);
        const statusCount = await ticketService.CountStatus();
        setCountStatus(statusCount);
      }catch(err){
        console.log(err);
        throw err;
      }finally{
        setLoading(false);
      }
    }
    CountStatus();
  },[]);
  const CreateTicket = async (createData) => {
    try {
      setLoading(true);
      const create = await ticketService.createTicket(createData);
      const newTickets = create.data ? create.data : create;
      setTicket((prev) => [...prev, newTickets]);
      Swal.fire("Create!", "Category has been Created!", "success");
      navigate("/dashboard/ticket");
    } catch (err) {
      Swal.fire("Error!", "Something went wrong while Creating.", "error");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const UpdateTickets = async (id, updateData) => {
    try {
      setLoading(true);
      const update = await ticketService.updateTicket(id, updateData);
      const NewUpdate = update.data ? update.data : update;

      setTicket((prev) => prev.map((t) => (t.id === id ? NewUpdate : t)));
      Swal.fire("Update!", "Tickets has been Updated!", "success");
    } catch (err) {
      Swal.fire("Error!", "Something went wrong while Updating.", "error");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteTicket = async (id) => {
    try {
      setLoading(true);
      await ticketService.deleteTicket(id);
      setTicket((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          data: prev.data.filter((c) => c.id !== id),
        };
      });
      Swal.fire("Delete!", "Ticket has been Delete!", "success");
    } catch (err) {
      console.log(err);
      Swal.fire("Error!", "Something went wrong while Update.", "error");
    } finally {
      setLoading(false);
    }
  };
  return {
    Ticket,
    CountStatus,
    Loading,
    CreateTicket,
    UpdateTickets,
    deleteTicket
  };
}
