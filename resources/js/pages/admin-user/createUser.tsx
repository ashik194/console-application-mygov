import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import InputError from '@/components/input-error';
import { store } from '@/routes/admin/user';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import Select from 'react-select';

export default function CreateUser() {
  const roleOptions = [
    { value: 'admin', label: 'Admin' },
    { value: 'vendor', label: 'Vendor' },
    { value: 'user', label: 'User' },
  ];

  const { data, setData, post, processing, errors } = useForm({
    citizen_id: '',
    email: '',
    mobile: '',
    role: '',
    nid: '',
    password: '',
    password_confirmation: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(store.post().url,{
      onSuccess: () => {
        setData({
          citizen_id: '',
          email: '',
          mobile: '',
          role: '',
          nid: '',
          password: '',
          password_confirmation: '',
        })
      }
    });
  };

  return (
    <AppLayout>
      <Head title="Create User" />

      <section className="flex items-center justify-center min-h-[calc(100vh-120px)] py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-muted/20 to-muted/40">
        <Card className="w-full border border-border/40 shadow-md bg-background/95 backdrop-blur-lg transition-all duration-300 hover:shadow-xl">
          <CardHeader className="text-center space-y-3 pb-6 border-b border-border/40">
            <CardTitle className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Create New User
            </CardTitle>
            <CardDescription className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Provide the user details below to add a new user to the system.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <Label htmlFor="citizen_id">Full citizen ID</Label>
                  <Input
                    id="citizen_id"
                    name="citizen_id"
                    type="text"
                    placeholder="Enter full citizen Id"
                    value={data.citizen_id}
                    onChange={(e) => setData('citizen_id', e.target.value)}
                    required
                  />
                  <InputError message={errors.citizen_id} />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="email@example.com"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    required
                  />
                  <InputError message={errors.email} />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="mobile">Mobile Number</Label>
                  <Input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    placeholder="01XXXXXXXXX"
                    value={data.mobile}
                    onChange={(e) => {
                      let val = e.target.value.slice(0, 11);
                      setData('mobile', val);
                    }}
                    required
                  />
                  <InputError message={errors.mobile} />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="role">User Role</Label>
                  <Select
                    id="role"
                    name="role"
                    options={roleOptions}
                    value={roleOptions.find((r) => r.value === data.role)}
                    onChange={(option) => setData('role', option?.value ?? '')}
                    className="react-select-container"
                    classNamePrefix="react-select"
                    placeholder="Select a role..."
                    isSearchable={false}
                  />
                  <InputError message={errors.role} />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="role">NID</Label>
                  {/* <Select
                    id="role"
                    name="role"
                    options={roleOptions}
                    value={roleOptions.find((r) => r.value === data.role)}
                    onChange={(option) => setData('role', option?.value ?? '')}
                    className="react-select-container"
                    classNamePrefix="react-select"
                    placeholder="Select a role..."
                    isSearchable={false}
                  /> */}
                  <Input
                    id="nid"
                    name="nid"
                    type="nid"
                    placeholder="Enter nid"
                    value={data.nid}
                    onChange={(e) => setData('nid', e.target.value)}
                    required
                  />
                  <InputError message={errors.nid} />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    required
                  />
                  <InputError message={errors.password} />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="password_confirmation">Confirm Password</Label>
                  <Input
                    id="password_confirmation"
                    name="password_confirmation"
                    type="password"
                    placeholder="Confirm password"
                    value={data.password_confirmation}
                    onChange={(e) =>
                      setData('password_confirmation', e.target.value)
                    }
                    required
                  />
                  <InputError message={errors.password_confirmation} />
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  className="w-full h-11 text-base font-medium shadow-sm hover:shadow-md transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                  disabled={processing}
                >
                  {processing ? (
                    <div className="flex items-center justify-center gap-2">
                      <Spinner />
                      <span>Creating...</span>
                    </div>
                  ) : (
                    'Create User'
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>
    </AppLayout>
  );
}
