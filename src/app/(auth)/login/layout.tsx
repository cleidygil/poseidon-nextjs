import { NextPage } from "next";

interface Props {
  children: React.ReactNode;
}

const LoginLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white">
      {children}
    </div>
  );
};

export default LoginLayout;
