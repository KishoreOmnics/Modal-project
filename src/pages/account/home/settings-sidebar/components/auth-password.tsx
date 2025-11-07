'use client';

import { useEffect, useState } from 'react';
import { RiCheckboxCircleFill } from '@remixicon/react';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const AuthPassword = () => {
  const initialPassword = 'Hello@123';

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [show, setShow] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [errors, setErrors] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const [touched, setTouched] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  //* Password Validation Logic (Runs on Blur / After finishing typing)
  useEffect(() => {
    const newErrors = { current: '', new: '', confirm: '' };

    if (touched.current && currentPassword !== initialPassword) {
      newErrors.current = 'Incorrect current password';
    }

    if (touched.new) {
      if (!newPassword) newErrors.new = 'New password is required';
      else if (newPassword === currentPassword)
        newErrors.new = 'Cannot be the same as current password';
      else if (newPassword.length < 8)
        newErrors.new = 'At least 8 characters required';
      else if (!/[A-Z]/.test(newPassword))
        newErrors.new = 'Include at least 1 uppercase letter';
      else if (!/[a-z]/.test(newPassword))
        newErrors.new = 'Include at least 1 lowercase letter';
      else if (!/[0-9]/.test(newPassword))
        newErrors.new = 'Include at least 1 number';
      else if (!/[!@#$%^&*]/.test(newPassword))
        newErrors.new = 'Include at least 1 special character';
    }

    if (touched.confirm && confirmPassword !== newPassword) {
      newErrors.confirm = 'Passwords do not match';
    }

    setErrors(newErrors);
  }, [currentPassword, newPassword, confirmPassword, touched]);

  // Button disabled logic
  const isDisabled =
    !currentPassword ||
    !newPassword ||
    !confirmPassword ||
    errors.current ||
    errors.new ||
    errors.confirm;

  const handleSave = () => {
    toast.custom(
      (t) => (
        <Alert
          variant="success"
          icon="success"
          close={false}
          onClose={() => toast.dismiss(t)}
        >
          <AlertIcon>
            <RiCheckboxCircleFill />
          </AlertIcon>
          <AlertTitle>Password Updated Successfully!</AlertTitle>
        </Alert>
      ),
      { position: 'top-right' },
    );
  };

  return (
    <Card>
      <CardHeader id="auth_password">
        <CardTitle>Password</CardTitle>
      </CardHeader>

      <CardContent className="grid gap-5">
        {/* Current Password */}
        <div className="w-full">
          <div className="flex items-baseline flex-wrap lg:flex-nowrap gap-2.5">
            <Label className="flex w-full max-w-56">Current Password</Label>
            <div className="relative w-full">
              <Input
                type={show.current ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                onBlur={() => setTouched({ ...touched, current: true })}
                placeholder="Enter current password"
              />
              <span
                className="absolute right-3 top-2.5 cursor-pointer text-muted-foreground"
                onClick={() => setShow({ ...show, current: !show.current })}
              >
                {show.current ? <EyeOff size={16} /> : <Eye size={16} />}
              </span>
            </div>
          </div>
          {/* {errors.current && touched.current && (
            <p className="text-red-500 text-xs mt-1">{errors.current}</p>
          )} */}
        </div>

        {/* New Password */}
        <div className="w-full">
          <div className="flex items-baseline flex-wrap lg:flex-nowrap gap-2.5">
            <Label className="flex w-full max-w-56">New Password</Label>
            <div className="relative w-full">
              <Input
                type={show.new ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                onBlur={() => setTouched({ ...touched, new: true })}
                placeholder="Enter new password"
              />
              <span
                className="absolute right-3 top-2.5 cursor-pointer text-muted-foreground"
                onClick={() => setShow({ ...show, new: !show.new })}
              >
                {show.new ? <EyeOff size={16} /> : <Eye size={16} />}
              </span>
            </div>
          </div>
          {/* {errors.new && touched.new && (
            <p className="text-red-500 text-xs mt-1">{errors.new}</p>
          )} */}
        </div>

        {/* Confirm Password */}
        <div className="w-full">
          <div className="flex items-baseline flex-wrap lg:flex-nowrap gap-2.5">
            <Label className="flex w-full max-w-56">Confirm Password</Label>
            <div className="relative w-full">
              <Input
                type={show.confirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setTouched({ ...touched, confirm: true })}
                placeholder="Confirm new password"
              />
              <span
                className="absolute right-3 top-2.5 cursor-pointer text-muted-foreground"
                onClick={() => setShow({ ...show, confirm: !show.confirm })}
              >
                {show.confirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </span>
              {/* {errors.confirm && touched.confirm && (
                <p className="text-red-500 text-xs mt-1">{errors.confirm}</p>
              )} */}
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2.5">
          <Button onClick={handleSave} disabled={!!isDisabled}>
            Reset Password
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export { AuthPassword };
