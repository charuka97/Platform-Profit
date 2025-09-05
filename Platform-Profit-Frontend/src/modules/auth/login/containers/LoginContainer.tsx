/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { Form } from 'antd';
import { Link } from 'react-router-dom';
import { routes } from '@utils/routes';
import { FC, useEffect } from 'react';
import { useLoginActions } from '../hooks';
import { ILoginSanitizedInputs } from '../models/login.interface';
import { Button, FormItem, InputField } from '@components/ui';

const LoginContainer: FC = () => {

    const [form] = Form.useForm();
    const { status, onSubmit, fieldErrors, } = useLoginActions();

    const onFinish = (values: ILoginSanitizedInputs) => onSubmit(values);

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
            className="flex flex-col w-full max-w-md gap-5 py-20 m-auto"
            initialValues={{
                email: "dilshanramesh81@gmail.com",
                password: "12345",
            }}>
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
                <InputField placeholder="Enter your email" />
            </FormItem>

            <FormItem
                label="Password"
                name="password"
                rules={[
                    {
                        required: true,
                        message: "Password is required",
                    },
                ]}
            >
                <InputField type="password" placeholder="Enter your password" />
            </FormItem>

            <div className="flex">
                <p>Forget Password ? <Link to={`/${routes.FORGET_PASSWORD}`}>Reset</Link></p>
            </div>

            <Button
                variant="primary"
                type="submit"
                size={"lg"}
                className="w-full"
                isLoading={status === "pending"}
                disabled={status === "pending"}
            >
                Login
            </Button>
        </Form>
    )
}

export default LoginContainer