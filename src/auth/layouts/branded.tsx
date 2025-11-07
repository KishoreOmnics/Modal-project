import { Outlet } from 'react-router-dom';
import { toAbsoluteUrl } from '@/lib/helpers';
import { Card, CardContent } from '@/components/ui/card';
import LoginpageImg from '../../../public/media/images/Loginpageillustration-removebg-preview.png';
import logo from '../../../public/media/images/Logo.png';

export function BrandedLayout() {
  return (
    <>
      <style>
        {`
          .branded-bg {
            background-image: url('${toAbsoluteUrl('/media/images/2600x1600/1.png')}');
          }
          .dark .branded-bg {
            background-image: url('${toAbsoluteUrl('/media/images/2600x1600/1-dark.png')}');
          }
        `}
      </style>

      {/* Force layout to take full screen width and height */}
      <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-muted/30 overflow-hidden">
        {/* LEFT — Login Card */}
        <div className="flex flex-col justify-center items-center bg-white px-6 lg:px-16">
          {/* Logo Placeholder */}
          <div className=" flex justify-center items-center">
            <img
              src={logo} // replace with actual logo later
              alt="Company Logo"
              className="h-17 w-33 mb-4 mt-4"
            />

            {/* <span className="text-xl font-bold text-blue-600">YourCompany</span> */}
          </div>

          {/* Login Card */}
          <Card className="w-full max-w-[400px] shadow-lg border border-border/40">
            <CardContent className="p-8">
              <Outlet />
            </CardContent>
          </Card>
        </div>

        {/* RIGHT — Illustration Section */}
        <div className="hidden lg:flex flex-col justify-center items-center bg-white border-l border-border relative overflow-hidden">
          {/* subtle background gradient */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-white opacity-70" />

          <div className="relative z-10 flex flex-col justify-center items-center text-center w-4/5 mx-auto">
            <h1 className="text-4xl font-semibold tracking-tight text-blue-600 leading-snug">
              Build, track, and grow with your team
            </h1>
            <p className="text-gray-600 mt-3 text-base font-medium max-w-md">
              Manage projects, collaborate effortlessly, and hit every deadline
              — all in one place.
            </p>
            <img
              src={LoginpageImg}
              alt="Team collaboration illustration"
              className="h-auto w-4/5 pt-12 drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    </>
  );
}
