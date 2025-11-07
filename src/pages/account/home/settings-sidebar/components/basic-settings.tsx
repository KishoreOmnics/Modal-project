/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from 'react';
import { AvatarInput } from '@/partials/common/avatar-input';
import { RiCheckboxCircleFill } from '@remixicon/react';
import { toast } from 'sonner';
import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Container } from '@/components/common/container';
import PhoneInputField from './PhoneNumberField';

const BasicSettings = () => {
  const initialData = {
    firstName: 'Kishore',
    lastName: 'Kumar',
    company: 'Omnics Technologies',
    phone: '',
  };

  const [formData, setFormData] = useState(initialData);

  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    setIsDirty(
      formData.firstName !== initialData.firstName ||
        formData.lastName !== initialData.lastName ||
        formData.company !== initialData.company ||
        formData.phone !== initialData.phone,
    );
  }, [formData]);

  const handleCancel = () => {
    setFormData(initialData);
  };

  const handleSave = () => {
    //  API request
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
  };

  return (
    <Card className="pb-2.5">
      <CardHeader id="basic_settings">
        <CardTitle>Basic Settings</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-5">
        {/* Photo Section */}
        <div className="flex items-center flex-wrap gap-2.5">
          <Label className="flex w-full max-w-56">Photo</Label>
          <div className="flex items-center justify-between flex-wrap grow gap-2.5">
            <span className="text-sm text-secondary-foreground truncate block max-w-[170px]">
              150x150px Profile.PNG
            </span>
            <AvatarInput />
          </div>
        </div>

        {/* First Name */}
        <div className="w-full">
          <div className="flex items-baseline flex-wrap lg:flex-nowrap gap-2.5">
            <Label className="flex w-full items-center gap-1 max-w-56">
              First Name
            </Label>
            <Input
              type="text"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
            />
          </div>
        </div>

        {/* Last Name */}
        <div className="w-full">
          <div className="flex items-baseline flex-wrap lg:flex-nowrap gap-2.5">
            <Label className="flex w-full items-center gap-1 max-w-56">
              Last Name
            </Label>
            <Input
              type="text"
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
            />
          </div>
        </div>

        {/* Company */}
        {/* <div className="w-full">
          <div className="flex items-baseline flex-wrap lg:flex-nowrap gap-2.5">
            <Label className="flex w-full items-center gap-1 max-w-56">
              Company
            </Label>
            <Input
              type="text"
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
            />
          </div>
        </div> */}

        {/* Phone */}
        <div className="w-full">
          <PhoneInputField
            value={formData.phone}
            onChange={(value: string) =>
              setFormData({ ...formData, phone: value })
            }
          />
        </div>

        <div className="flex justify-end pt-2.5 gap-2.5">
          {isDirty && (
            <Button variant={'outline'} onClick={handleCancel}>
              Cancel
            </Button>
          )}
          <Button onClick={handleSave} disabled={!isDirty}>
            Save Changes
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export { BasicSettings };
