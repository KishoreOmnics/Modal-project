/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from 'react';
import { RiCheckboxCircleFill } from '@remixicon/react';
import { toast } from 'sonner';
import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const AuthEmail = () => {
  const originalEmail = 'jason@studio.io'; // existing email from backend

  const [emailInput, setEmailInput] = useState(originalEmail);
  const [isChanged, setIsChanged] = useState(false);

  // Detect changes
  useEffect(() => {
    setIsChanged(emailInput !== originalEmail);
  }, [emailInput]);

  // Cancel changes
  const handleCancel = () => {
    setEmailInput(originalEmail);
    setIsChanged(false);
  };

  const handleSave = () => {
    console.log('Saved email:', emailInput);
    //  API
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
          <AlertTitle>Changes Saved</AlertTitle>
        </Alert>
      ),
      {
        position: 'top-right',
      },
    );
    setIsChanged(false);
  };

  return (
    <Card className="pb-2.5">
      <CardHeader id="auth_email">
        <CardTitle>Email</CardTitle>
      </CardHeader>

      <CardContent className="grid gap-6 pt-7.5">
        {/* Email Field */}
        <div className="flex items-baseline flex-wrap lg:flex-nowrap gap-2.5">
          <Label className="flex w-full max-w-56">Email</Label>
          <Input
            type="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          {isChanged && (
            <Button
              variant="outline"
              onClick={handleCancel}
              className="min-w-[100px]"
            >
              Cancel
            </Button>
          )}
          <Button
            onClick={handleSave}
            disabled={!isChanged}
            className="min-w-[120px]"
          >
            Save Changes
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export { AuthEmail };
