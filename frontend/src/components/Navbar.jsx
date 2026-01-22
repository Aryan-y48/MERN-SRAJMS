import React from "react";
import { FiLogOut } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import CustomButton from "./CustomButton";
import ThemeToggle from "./ThemeToggle";
const Navbar = () => {
  const router = useLocation();
  const navigate = useNavigate();

  const logouthandler = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userType");
    navigate("/");
  };

  return (
    <div className="shadow-md px-6 py-4 mb-6 dark:bg-gray-800 dark:border-gray-700">
      <div className="max-w-7xl flex justify-between items-center mx-auto">
        <p
          className="font-semibold text-2xl flex justify-center items-center cursor-pointer text-gray-800 dark:text-gray-200"
          onClick={() => navigate("/")}
        >
          <span className="mr-2">
            <RxDashboard />
          </span>{" "}
          {router.state && router.state.type} Dashboard
        </p>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <CustomButton variant="danger" onClick={logouthandler}>
            Logout
            <span className="ml-2">
              <FiLogOut />
            </span>
          </CustomButton>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
