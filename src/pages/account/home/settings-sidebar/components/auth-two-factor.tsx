/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from 'react';
import { HexagonBadge } from '@/partials/common/hexagon-badge';
import { DropdownMenu6 } from '@/partials/dropdown-menu/dropdown-menu-6';
import { EllipsisVertical, Eye, EyeOff, ShieldCheck, X } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

const AuthTwoFactor = () => {
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [password, setPassword] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mode, setMode] = useState<'enable' | 'disable' | 'recovery' | null>(
    null,
  );
  const [step, setStep] = useState<'password' | 'codes' | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const recoveryCodes = [
    'A93B-X5DF-29JQ',
    'H28D-FL02-9QMZ',
    'W39K-D2NF-0ASX',
    'Q48J-Z5PL-1KTY',
    'L59R-H6QT-2MWB',
    'S59R-K6PT-2EWB',
  ];

  const handleToggle = (checked: boolean) => {
    setMode(checked ? 'enable' : 'disable');
    setPassword('');
    setStep('password');
    setIsModalOpen(true);
  };

  const handleRecoveryCodes = () => {
    if (!is2FAEnabled) return;
    setMode('recovery');
    setPassword('');
    setStep('password');
    setIsModalOpen(true);
  };

  const handlePasswordSubmit = () => {
    if (!password.trim()) return;
    if (mode === 'enable') {
      setIs2FAEnabled(true);
      setStep('codes');
    } else if (mode === 'disable') {
      setIs2FAEnabled(false);
      setIsModalOpen(false);
    } else if (mode === 'recovery') {
      setStep('codes');
    }
  };

  const renderCodesView = () => (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogContent
        className="
        sm:max-w-md
        w-full
        p-6
        rounded-xl
        border border-border
        shadow-sm
        bg-card
        flex flex-col
        gap-5
      "
      >
        {/* Header */}
        <DialogHeader>
          <DialogTitle className="text-base font-semibold leading-none text-primary">
            Two-Factor Authentication
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground pt-1">
            Scan the QR code or save your recovery codes securely to complete
            setup.
          </DialogDescription>
        </DialogHeader>

        {/* QR Section */}
        <div className="flex justify-center">
          <div
            className="
            w-[180px] h-[180px]
            flex items-center justify-center
            bg-muted/20
            border border-border
            rounded-lg
            shadow-sm
          "
          >
            {/* Replace with actual QR image */}
            <span className="text-xs text-muted-foreground text-center leading-tight">
              QR
              <br />
              Code
            </span>
          </div>
        </div>

        {/* Recovery Codes */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground">Recovery Codes</p>
          <div className="grid grid-cols-2 gap-2 text-sm font-mono">
            {recoveryCodes.map((code, i) => (
              <div
                key={i}
                className="
                py-1.5 px-2
                font-semibold text-center
                bg-muted/30
                text-yellow-700
                rounded-md
                border border-border/40
              "
              >
                {code}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="flex justify-end pt-2">
          <Button
            onClick={() => setIsModalOpen(false)}
            className="min-w-[90px] pt-0"
          >
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );

  const renderPasswordStep = () => {
    return (
      <DialogContent
        className="
        sm:max-w-md w-full
      
        rounded-xl
        border border-border
        shadow-sm
        bg-card
        flex flex-col gap-2.5
      "
      >
        {/* Header */}
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-base font-semibold leading-none">
            {mode === 'disable'
              ? 'Confirm Password to Disable 2FA'
              : mode === 'recovery'
                ? 'Verify Password for Recovery Codes'
                : 'Verify Password'}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Enter your password to
            {mode === 'enable'
              ? ' enable Two-Factor Authentication.'
              : mode === 'recovery'
                ? ' view your recovery codes.'
                : ' disable Two-Factor Authentication.'}
          </DialogDescription>
        </DialogHeader>

        {/* Input Field */}
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-9 pr-10 text-sm"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-3 flex items-center text-muted-foreground hover:text-foreground"
          >
            {showPassword ? (
              <EyeOff size={16} className="text-muted-foreground" />
            ) : (
              <Eye size={16} className="text-muted-foreground" />
            )}
          </button>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-2.5">
          <Button
            variant="outline"
            onClick={() => setIsModalOpen(false)}
            className="min-w-[90px]"
          >
            Cancel
          </Button>
          <Button
            onClick={handlePasswordSubmit}
            disabled={!password.trim()}
            className="min-w-[90px]"
          >
            Continue
          </Button>
        </div>
      </DialogContent>
    );
  };

  return (
    <>
      <Card>
        <CardHeader id="auth_two_factor">
          <CardTitle>Two-Factor Authentication</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col lg:py-7.5 lg:gap-7.5 gap-3">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap justify-between items-center  rounded-xl px-5 py-4 gap-4 sm:gap-5">
              {/* Left  */}
              <div className="flex items-center gap-3.5 min-w-[260px]">
                <HexagonBadge
                  stroke="stroke-input"
                  fill="fill-muted/30"
                  size="size-[50px]"
                  badge={
                    <ShieldCheck className="text-xl text-muted-foreground" />
                  }
                />
                <div className="flex flex-col gap-0.5">
                  <Link
                    to="#"
                    className="text-sm font-medium text-foreground hover:text-primary-active"
                  >
                    Authenticator App (TOTP)
                  </Link>
                  <div className="flex flex-col gap-5">
                    <div className="text-sm text-foreground">
                      Add an extra layer of protection during sign-in to make
                      sure your privacy is same.
                    </div>
                  </div>
                </div>
              </div>

              {/* Right  */}
              {/* <div className="flex items-center gap-3 sm:gap-4 ml-auto">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!is2FAEnabled}
                  onClick={handleRecoveryCodes}
                  className="whitespace-nowrap"
                >
                  Recovery Codes
                </Button>
                <Switch
                  size="sm"
                  checked={is2FAEnabled}
                  onCheckedChange={handleToggle}
                />
              </div> */}
            </div>
          </div>

          <div className="flex justify-end gap-2.5">
            <Button
              variant="outline"
              size="sm"
              disabled={!is2FAEnabled}
              onClick={handleRecoveryCodes}
              className="whitespace-nowrap"
            >
              Recovery Codes
            </Button>
            <Switch
              className="mt-1"
              size="sm"
              checked={is2FAEnabled}
              onCheckedChange={handleToggle}
            />
          </div>
        </CardContent>
      </Card>

      {/* Dialog */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md rounded-xl p-6 space-y-5">
          {step === 'password' && renderPasswordStep()}
          {step === 'codes' && renderCodesView()}
        </DialogContent>
      </Dialog>
    </>
  );
};

export { AuthTwoFactor };
