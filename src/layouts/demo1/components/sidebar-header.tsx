import { ChevronFirst } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '@/lib/helpers';
import { cn } from '@/lib/utils';
import { useSettings } from '@/providers/settings-provider';
import { Button } from '@/components/ui/button';
import Logo from '../../../../public/media/images/Logo.png';

export function SidebarHeader() {
  const { settings, storeOption } = useSettings();

  const handleToggleClick = () => {
    storeOption(
      'layouts.demo1.sidebarCollapse',
      !settings.layouts.demo1.sidebarCollapse,
    );
  };

  return (
    <div className="sidebar-header hidden lg:flex items-center relative justify-between px-3 lg:px-6 shrink-0">
      <Link to="/">
        <div className="dark:hidden">
          <img
            src={Logo}
            // src={toAbsoluteUrl('/media/logo3.png')}
            className="default-logo h-[40px] w-[100px]"
            // src={toAbsoluteUrl('/media/app/default-logo.svg')}

            alt="Default Logo"
          />
          <img
            // src={toAbsoluteUrl('/media/')}
            className="small-logo h-[21px] max-w-9"
            // src={toAbsoluteUrl('/media/app/mini-logo.svg')}
            src={Logo}
            alt="Mini Logo"
          />
        </div>
        <div className="hidden dark:block">
          <img
            src={toAbsoluteUrl('/media/logo3.png')}
            className="default-logo h-[48px] w-[150px]"
            // src={toAbsoluteUrl('/media/app/default-logo-dark.svg')}
            // className="default-logo h-[22px] max-w-none"
            alt="Default Dark Logo"
          />
          <img
            src={toAbsoluteUrl('/media/minilogo.png')}
            className="small-logo h-[33px] max-w-none"
            // src={toAbsoluteUrl('/media/app/mini-logo.svg')}
            // className="small-logo h-[22px] max-w-none"
            alt="Mini Logo"
          />
        </div>
      </Link>
      <Button
        onClick={handleToggleClick}
        size="sm"
        mode="icon"
        variant="outline"
        className={cn(
          'size-6 absolute start-full top-2/4 rtl:translate-x-2/4 -translate-x-2/4 -translate-y-2/4',
          settings.layouts.demo1.sidebarCollapse
            ? 'ltr:rotate-180'
            : 'rtl:rotate-180',
        )}
      >
        <ChevronFirst className="size-4!" />
      </Button>
    </div>
  );
}
