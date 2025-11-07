// /* eslint-disable @typescript-eslint/no-unused-vars */
// import { useEffect, useRef, useState } from 'react';
// import { AccountSettingsSidebar } from '@/pages/account/home/settings-sidebar';
// import { cn } from '@/lib/utils';
// import { useIsMobile } from '@/hooks/use-mobile';
// import { useScrollPosition } from '@/hooks/use-scroll-position';
// import { useSettings } from '@/providers/settings-provider';
// import { Scrollspy } from '@/components/ui/scrollspy';
// import {
//   AdvancedSettingsAddress,
//   AdvancedSettingsAppearance,
//   AdvancedSettingsNotifications,
//   AdvancedSettingsPreferences,
//   AuthEmail,
//   AuthPassword,
//   AuthSingleSingOn,
//   AuthSocialSignIn,
//   AuthTwoFactor,
//   BasicSettings,
//   DeleteAccount,
//   ExternalServicesIntegrations,
//   ExternalServicesManageApi,
// } from './components';

// const stickySidebarClasses: Record<string, string> = {
//   'demo1-layout': 'top-[calc(var(--header-height)+1rem)]',
//   'demo2-layout': 'top-[calc(var(--header-height)+1rem)]',
//   'demo3-layout': 'top-[calc(var(--header-height)+var(--navbar-height)+1rem)]',
//   'demo4-layout': 'top-[3rem]',
//   'demo5-layout': 'top-[calc(var(--header-height)+1.5rem)]',
//   'demo6-layout': 'top-[3rem]',
//   'demo7-layout': 'top-[calc(var(--header-height)+1rem)]',
//   'demo8-layout': 'top-[3rem]',
//   'demo9-layout': 'top-[calc(var(--header-height)+1rem)]',
//   'demo10-layout': 'top-[1.5rem]',
// };

// export function AccountSettingsSidebarContent() {
//   const isMobile = useIsMobile();
//   const { settings } = useSettings();
//   const [sidebarSticky, setSidebarSticky] = useState(false);

//   // Initialize ref for parentEl
//   const parentRef = useRef<HTMLElement | Document>(document); // Default to document
//   const scrollPosition = useScrollPosition({ targetRef: parentRef });

//   // Effect to update parentRef after the component mounts
//   useEffect(() => {
//     const scrollableElement = document.getElementById('scrollable_content');
//     if (scrollableElement) {
//       parentRef.current = scrollableElement;
//     }
//   }, []); // Run only once on component mount

//   // Handle scroll position and sidebar stickiness
//   useEffect(() => {
//     setSidebarSticky(scrollPosition > 100);
//   }, [scrollPosition]);

//   // Get the sticky class based on the current layout, provide a default if not found
//   const stickyClass = settings?.layout
//     ? stickySidebarClasses[settings?.layout] ||
//       'top-[calc(var(--header-height)+1rem)]'
//     : 'top-[calc(var(--header-height)+1rem)]';

//   return (
//     <div className="flex-col grow gap-5 lg:gap-7.5">
//       {/* {!isMobile && (
//         <div className="w-[230px] shrink-0">
//           <div
//             className={cn(
//               'w-[230px]',
//               sidebarSticky && `fixed z-10 start-auto ${stickyClass}`,
//             )}
//           >
//             <Scrollspy offset={100} targetRef={parentRef}>
//               <AccountSettingsSidebar />
//             </Scrollspy>
//           </div>
//         </div>
//       )} */}
//       <div className="flex items-stretch grow gap-5 lg:gap-7.5">
//         <div className="flex items-stretch grow gap-5 lg:gap-7.5">
//           <BasicSettings />
//           <AuthEmail />
//           <AuthPassword />
//         </div>
//         {/* <AuthSocialSignIn />
//         <AuthSingleSingOn /> */}
//         <div>
//           <AuthTwoFactor />
//           {/* <AdvancedSettingsPreferences /> */}
//           {/* <AdvancedSettingsAppearance title={''} /> */}
//           {/* <AdvancedSettingsNotifications />
//         <AdvancedSettingsAddress />
//         <ExternalServicesManageApi title={''} switch={false} />
//         <ExternalServicesIntegrations /> */}
//           <DeleteAccount />
//         </div>
//       </div>
//     </div>
//   );
// }

/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useRef, useState } from 'react';
import { AccountSettingsSidebar } from '@/pages/account/home/settings-sidebar';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { useScrollPosition } from '@/hooks/use-scroll-position';
import { useSettings } from '@/providers/settings-provider';
import { Scrollspy } from '@/components/ui/scrollspy';
import {
  AdvancedSettingsAddress,
  AdvancedSettingsAppearance,
  AdvancedSettingsNotifications,
  AdvancedSettingsPreferences,
  AuthEmail,
  AuthPassword,
  AuthSingleSingOn,
  AuthSocialSignIn,
  AuthTwoFactor,
  BasicSettings,
  DeleteAccount,
  ExternalServicesIntegrations,
  ExternalServicesManageApi,
} from './components';

const stickySidebarClasses: Record<string, string> = {
  'demo1-layout': 'top-[calc(var(--header-height)+1rem)]',
  'demo2-layout': 'top-[calc(var(--header-height)+1rem)]',
  'demo3-layout': 'top-[calc(var(--header-height)+var(--navbar-height)+1rem)]',
  'demo4-layout': 'top-[3rem]',
  'demo5-layout': 'top-[calc(var(--header-height)+1.5rem)]',
  'demo6-layout': 'top-[3rem]',
  'demo7-layout': 'top-[calc(var(--header-height)+1rem)]',
  'demo8-layout': 'top-[3rem]',
  'demo9-layout': 'top-[calc(var(--header-height)+1rem)]',
  'demo10-layout': 'top-[1.5rem]',
};

export function AccountSettingsSidebarContent() {
  const isMobile = useIsMobile();
  const { settings } = useSettings();
  const [sidebarSticky, setSidebarSticky] = useState(false);

  const parentRef = useRef<HTMLElement | Document>(document);
  const scrollPosition = useScrollPosition({ targetRef: parentRef });

  useEffect(() => {
    const scrollableElement = document.getElementById('scrollable_content');
    if (scrollableElement) parentRef.current = scrollableElement;
  }, []);

  useEffect(() => {
    setSidebarSticky(scrollPosition > 100);
  }, [scrollPosition]);

  const stickyClass = settings?.layout
    ? stickySidebarClasses[settings?.layout] ||
      'top-[calc(var(--header-height)+1rem)]'
    : 'top-[calc(var(--header-height)+1rem)]';

  return (
    <div className="flex grow gap-5 lg:gap-7.5">
      <div className="flex flex-col grow gap-5 lg:gap-7.5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-7.5">
          {/* LEFT */}
          <div className="flex flex-col gap-5 lg:gap-7.5">
            <BasicSettings />
            <AuthTwoFactor />
          </div>

          {/* RIGHT*/}
          <div className="flex flex-col gap-5 lg:gap-7.5">
            <AuthEmail />
            <AuthPassword />
            <DeleteAccount />
          </div>
        </div>
      </div>
    </div>
  );
}
