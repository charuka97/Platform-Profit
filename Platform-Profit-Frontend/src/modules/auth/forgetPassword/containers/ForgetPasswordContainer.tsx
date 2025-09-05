/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { Form } from 'antd'
import { Link } from 'react-router-dom';
import { routes } from '@utils/routes';
import { useEffect } from 'react';
import { useRequestToken } from '../hooks';
import { Button, FormItem, InputField } from '@components/ui';

const ForgetPasswordContainer = () => {

    const [form] = Form.useForm();

    const { status, fieldErrors, onSubmit } = useRequestToken();

    const onFinish = (values: any) => {
        values.type = "web";
        onSubmit(values, () => {
            form.resetFields();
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
                <InputField placeholder="Enter your email" />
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

            <div className="flex">
                <p>Back to <Link to={`/${routes.LOGIN}`}>Login</Link></p>
            </div>
        </Form>
    )
}

export default ForgetPasswordContainer