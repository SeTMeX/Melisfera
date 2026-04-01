import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useUserStore from "@/stores/useUserStore";
import { toast } from "sonner";

export const useUser = () => {
  const { user, reset } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      reset();
    }
  }, []);

  const logout = () => {
    reset();
    navigate("/");
    toast.success("Ai fost deconectat cu succes.");
  };

  return { user, logout };
};