/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useRef, useState } from 'react';
import { RiCheckboxCircleFill } from '@remixicon/react';
import { ErrorMessage, Field, Formik } from 'formik';
import { Eye, EyeOff, X } from 'lucide-react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const roleOptions = [
  { value: 'User', label: 'User' },
  { value: 'Admin', label: 'Admin' },
];

const validationSchema = Yup.object().shape({
  firstName: Yup.string().required('First name is required').max(50),
  lastName: Yup.string().required('Last name is required').max(50),
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().required('Password is required').min(8),
  confirmPassword: Yup.string()
    .required('Confirm password is required')
    .oneOf([Yup.ref('password')], 'Passwords must match'),
  role: Yup.string()
    .oneOf(['User', 'Admin'], 'Invalid role')
    .required('Role is required'),
});

export function AddUserModal({ open, onOpenChange, onSubmit }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [wasJustSelected, setWasJustSelected] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const formikRef = useRef<any>(null);
  const cancelRef = useRef<HTMLButtonElement | null>(null);

  const closeSelectCleanly = () => {
    setIsRoleOpen(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        triggerRef.current?.blur();
      });
    });
  };

  const handleCancel = (resetForm: () => void) => {
    setIsRoleOpen(false);
    onOpenChange(false);
    resetForm();
  };

  useEffect(() => {
    if (!isRoleOpen) return;

    const onPointerDownCapture = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      const btn = cancelRef.current;
      if (btn) {
        const rect = btn.getBoundingClientRect();
        const inside =
          x >= rect.left &&
          x <= rect.right &&
          y >= rect.top &&
          y <= rect.bottom;
        if (inside) {
          e.preventDefault();
          e.stopPropagation();

          setIsRoleOpen(false);

          requestAnimationFrame(() => {
            formikRef.current?.resetForm();
            onOpenChange(false);
          });
        }
      }
    };

    document.addEventListener('pointerdown', onPointerDownCapture, true);
    return () =>
      document.removeEventListener('pointerdown', onPointerDownCapture, true);
  }, [isRoleOpen, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-lg w-full p-0 rounded-xl border border-border bg-card shadow-sm flex flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between w-full px-6 py-4 border-b border-border">
          <DialogTitle className="text-lg font-semibold">
            Add New User
          </DialogTitle>

          <button
            type="button"
            ref={cancelRef}
            tabIndex={-1}
            aria-hidden="true"
            onMouseDown={(e) => {
              if (!isRoleOpen) {
                e.preventDefault();
                formikRef.current?.resetForm();
                onOpenChange(false);
              }
            }}
            className="rounded-md p-1 hover:bg-muted text-muted-foreground hover:text-foreground transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <Formik
          initialValues={{
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: '',
            role: 'User',
          }}
          validationSchema={validationSchema}
          validateOnBlur
          validateOnChange={false}
          innerRef={formikRef}
          onSubmit={(values, actions) => {
            onSubmit?.(values);
            actions.resetForm();
            onOpenChange(false);

            toast.custom(
              () => (
                <Alert variant="success" icon="success" close={false}>
                  <AlertIcon>
                    <RiCheckboxCircleFill className="size-5" />
                  </AlertIcon>
                  <AlertTitle>Member Added Successfully</AlertTitle>
                </Alert>
              ),
              { position: 'top-right' },
            );
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            resetForm,
            setFieldValue,
          }) => (
            <>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 px-6 py-5"
              >
                {/* First  Last Name */}
                <div className="flex gap-3">
                  <div className="flex flex-col gap-2.5 w-full">
                    <label className="text-sm font-medium">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <Field name="firstName">
                      {({ field }: any) => (
                        <Input
                          {...field}
                          placeholder="Enter first name"
                          className={
                            errors.firstName && touched.firstName
                              ? 'border-red-500'
                              : ''
                          }
                          onBlur={handleBlur}
                        />
                      )}
                    </Field>
                    <ErrorMessage
                      name="firstName"
                      component="div"
                      className="text-xs text-red-500"
                    />
                  </div>

                  <div className="flex flex-col gap-2.5 w-full">
                    <label className="text-sm font-medium">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <Field name="lastName">
                      {({ field }: any) => (
                        <Input
                          {...field}
                          placeholder="Enter last name"
                          className={
                            errors.lastName && touched.lastName
                              ? 'border-red-500'
                              : ''
                          }
                          onBlur={handleBlur}
                        />
                      )}
                    </Field>
                    <ErrorMessage
                      name="lastName"
                      component="div"
                      className="text-xs text-red-500"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-sm font-medium">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <Field name="email">
                    {({ field }: any) => (
                      <Input
                        {...field}
                        type="email"
                        placeholder="Enter email"
                        className={
                          errors.email && touched.email ? 'border-red-500' : ''
                        }
                        onBlur={handleBlur}
                      />
                    )}
                  </Field>
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-xs text-red-500"
                  />
                </div>

                {/* Password */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-sm font-medium">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter password"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={
                        errors.password && touched.password
                          ? 'border-red-500 pr-8'
                          : 'pr-8'
                      }
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-xs text-red-500"
                  />
                </div>

                {/* Confirm Password */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-sm font-medium">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Input
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm password"
                      value={values.confirmPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={
                        errors.confirmPassword && touched.confirmPassword
                          ? 'border-red-500 pr-8'
                          : 'pr-8'
                      }
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 -translate-y-1/2"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                  <ErrorMessage
                    name="confirmPassword"
                    component="div"
                    className="text-xs text-red-500"
                  />
                </div>

                {/* Role */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-sm font-medium">
                    Role <span className="text-red-500">*</span>
                  </label>
                  <Select
                    open={isRoleOpen}
                    onOpenChange={setIsRoleOpen}
                    value={values.role}
                    onValueChange={(v) => {
                      setFieldValue('role', v);
                      setWasJustSelected(true);
                      setTimeout(() => setWasJustSelected(false), 150);
                      closeSelectCleanly();
                    }}
                  >
                    <SelectTrigger
                      ref={triggerRef}
                      onFocus={(e) => {
                        if (e.relatedTarget && !wasJustSelected) {
                          setIsRoleOpen(true);
                        }
                      }}
                      className={
                        errors.role && touched.role ? 'border-red-500' : ''
                      }
                    >
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent position="popper" side="top">
                      {roleOptions.map((r) => (
                        <SelectItem
                          key={r.value}
                          value={r.value}
                          onPointerDown={() => {
                            setFieldValue('role', r.value);
                            closeSelectCleanly();
                          }}
                        >
                          {r.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <ErrorMessage
                    name="role"
                    component="div"
                    className="text-xs text-red-500"
                  />
                </div>
              </form>

              <DialogFooter className="px-6 py-4 border-t border-border flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  ref={cancelRef}
                  onMouseDown={(e) => {
                    if (!isRoleOpen) {
                      e.preventDefault();
                      formikRef.current?.resetForm();
                      onOpenChange(false);
                    }
                  }}
                  className="min-w-[90px]"
                >
                  Close
                </Button>

                <Button
                  type="button"
                  onClick={() => formikRef.current?.handleSubmit()}
                  className="min-w-[90px]"
                >
                  Submit
                </Button>
              </DialogFooter>
            </>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
}
