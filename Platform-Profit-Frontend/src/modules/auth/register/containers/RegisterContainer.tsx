/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { Form } from 'antd';
import { Link } from 'react-router-dom';
import { routes } from '@utils/routes';
import { FC, useEffect } from 'react';
import { useRegisterActions } from '../hooks';
import { IRegisterSanitizedInputs } from '../models/register.interface';
import { Button, FormItem, InputField } from '@components/ui';

const RegisterContainer: FC = () => {

    const [form] = Form.useForm();

    const { status, fieldErrors, onSubmit } = useRegisterActions();

    const onFinish = (values: IRegisterSanitizedInputs) => {
        delete values.passwordConfirmation;
        onSubmit(values);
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
        >
            <FormItem
                label="Name"
                name="name"
                rules={[
                    {
                        required: true,
                        message: "Name is required",
                    }
                ]}
            >
                <InputField placeholder="Enter your name" />
            </FormItem>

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

            <FormItem
                label="Password Confirmation"
                name="passwordConfirmation"
                dependencies={['password']}
                rules={[
                    {
                        required: true,
                        message: "Password confirmation is required",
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
                <InputField type="password" placeholder="Enter your password confirmation" />
            </FormItem>

            <div className="flex">
                <p>Already have an Account ? <Link to={`/${routes.LOGIN}`}>Login</Link></p>
            </div>

            <Button
                variant="primary"
                type="submit"
                size={"lg"}
                className="w-full"
                isLoading={status === "pending"}
                disabled={status === "pending"}
            >
                Register
            </Button>
        </Form>
    )
}

export default RegisterContainer