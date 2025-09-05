/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { Form } from 'antd';
import { routes } from '@utils/routes';
import { useEffect } from 'react';
import { usePasswordReset } from '../hooks';
import { Button, FormItem, InputField } from '@components/ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ResetPasswordSanitizedInputs } from '../models/resetPassword.interface';

const ResetPasswordContainer = () => {

    const navigate = useNavigate();

    const [searchParams] = useSearchParams();

    const [form] = Form.useForm();

    const { status, fieldErrors, onSubmit } = usePasswordReset();

    const onFinish = (values: ResetPasswordSanitizedInputs) => {
        delete values.passwordConfirmation;
        values.tempKey = searchParams.get("resetKey")
        onSubmit(values, () => {
            form.resetFields();
            navigate(`/${routes.LOGIN}`, { replace: true });
        });
    };

    useEffect(() => {
        if (!fieldErrors) {
            form.resetFields([]);
        } else {
            form.setFields(fieldErrors);
        }
    }, [fieldErrors, form]);

    return (
        <Form
            form={form}
            onFinish={onFinish}
            className="py-36 flex flex-col w-full max-w-md gap-5 m-auto"
            initialValues={{
                email: searchParams.get('email'),
            }}
        >
            <FormItem
                label="E-mail Address"
                name="email"
                rules={[
                    {
                        required: true,
                        message: "Email is required",
                    },
                    {
                        type: "email",
                        message: "Please enter valid email",
                    },
                ]}
            >
                <InputField placeholder="Enter your email" disabled />
            </FormItem>

            <FormItem
                label="New Password"
                name="password"
                rules={[
                    {
                        required: true,
                        message: 'Please enter password!',
                    }
                ]}
            >
                <InputField type="password" placeholder="Enter your password agin" />
            </FormItem>

            <FormItem
                label="Confirm Password"
                name="passwordConfirmation"
                dependencies={['password']}
                rules={[
                    {
                        required: true,
                        message: 'Please confirm your password!',
                    },
                    ({ getFieldValue }) => ({
                        validator(_, value) {
                            if (!value || getFieldValue('password') === value) {
                                return Promise.resolve();
                            }
                            return Promise.reject(new Error('The new password that you entered do not match!'));
                        },
                    }),
                ]}
            >
                <InputField type="password" placeholder="Enter your password agin" />
            </FormItem>

            <Button
                variant="primary"
                type="submit"
                size={"lg"}
                className="w-full"
                isLoading={status === "pending"}
                disabled={status === "pending"}
            >
                Continue
            </Button>
        </Form>
    )
}

export default ResetPasswordContainer