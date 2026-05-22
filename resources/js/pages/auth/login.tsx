import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import AppLogo from '@/components/app-logo';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Masuk" />

            <div className="flex flex-col items-center gap-8">
                {/* Logo */}
                <div className="flex flex-col items-center gap-3">
                    <AppLogo />
                </div>

                <div className="w-full space-y-6">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900">Selamat Datang</h1>
                        <p className="mt-1 text-sm text-gray-500">Masuk ke akun Anda untuk melanjutkan</p>
                    </div>

                    <Form
                        {...store.form()}
                        resetOnSuccess={['password']}
                        className="flex flex-col gap-5"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                                            Email
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="email"
                                            placeholder="admin@payroll.com"
                                            className="h-12 rounded-lg border-gray-300 bg-white px-4 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                                                Kata Sandi
                                            </Label>
                                            {canResetPassword && (
                                                <TextLink
                                                    href={request()}
                                                    className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                                                    tabIndex={5}
                                                >
                                                    Lupa kata sandi?
                                                </TextLink>
                                            )}
                                        </div>
                                        <Input
                                            id="password"
                                            type="password"
                                            name="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            placeholder="Masukkan kata sandi"
                                            className="h-12 rounded-lg border-gray-300 bg-white px-4 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        <InputError message={errors.password} />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="h-12 w-full rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-50"
                                    tabIndex={4}
                                    disabled={processing}
                                >
                                    {processing ? <Spinner className="mr-2 h-4 w-4" /> : null}
                                    Masuk
                                </Button>

                                <div className="flex items-center justify-center gap-1 text-sm text-gray-500">
                                    <span>Belum punya akun?</span>
                                    <TextLink
                                        href={register()}
                                        className="font-medium text-indigo-600 hover:text-indigo-700"
                                        tabIndex={5}
                                    >
                                        Daftar
                                    </TextLink>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </div>

            {status && (
                <div className="mt-4 text-center text-sm font-medium text-green-600">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Masuk ke PayrollApp',
    description: 'Masuk untuk mengelola penggajian',
};