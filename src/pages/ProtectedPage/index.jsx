import UserImage from "@assets/UserImage.png";
import { useStore } from "@state";

export default function ProtectedPage() {
  const { auth } = useStore();
  console.log({ auth });

  return (
    <>
      <div className="w-screen h-screen flex justify-center items-center ">
        <div className="text-white text-2xl lg:w-4/5 lg:h-[36rem] rounded-md shadow-lg flex items-center justify-start">
          <div className="w-1/2 h-full">
            <h3 className="text-black text-center">User Image</h3>{" "}
            <div className="flex justify-center items-center h-full">
              <img
                src={UserImage}
                alt="Image.jpeg"
                className="lg:w-44 lg:h-44 object-cover"
              />
            </div>
          </div>
          <div className="w-1/2 h-full">
            <h3 className="text-black">User Information</h3>{" "}
            <div className="flex flex-col">
              <span className="text-gray-400">Email: {auth.user.email}</span>
              <span className="text-gray-400">
                STATUS: {auth.user.user_status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
