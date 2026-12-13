import { checkUser } from "@/Actions/check-user";
import { redirect } from "next/navigation";

const DashBoard = async () => {
  const user = await checkUser();
  if (!user) redirect("/sign-in");
  return <div>Dashboard</div>;
};
export default DashBoard;
