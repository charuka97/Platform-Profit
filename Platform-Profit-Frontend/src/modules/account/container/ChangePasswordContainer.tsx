/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC, useEffect } from 'react'
import { Form } from 'antd'
import { useChangePassword } from '../hooks';
import { Button, FormItem, InputField } from '@components/ui';
import { IChangePasswordSanitizedInputs } from '../model/changePassword.interface';

const ChangePasswordContainer: FC = () => {

    const [form] = Form.useForm();

    const { status, onSubmit, fieldErrors } = useChangePassword();

    const onFinish = (values: IChangePasswordSanitizedInputs) => {
        delete values.confirmPassword;
        onSubmit(values, () => {
            form.resetFields();
        })
    };

    useEffect(() => {
        if (!fieldErrors) {
            form.resetFields([]);
        } else {
            form.setFields(fieldErrors);
        }
    }, [form, fieldErrors]);

    return (
        <div>
            ChangePassword

            <Form
                form={form}
                onFinish={onFinish}
                scrollToFirstError
            >
                <FormItem
                    label="Current Password"
                    name="oldPassword"
                    rules={[
                        {
                            required: true,
                            message: "Current password is required",
                        }
                    ]}
                >
                    <InputField type="password" placeholder="Current password" />
                </FormItem>

                <FormItem
                    label="New Password"
                    name="newPassword"
                    rules={[
                        {
                            required: true,
                            message: "New password is required",
                        }
                    ]}
                >
                    <InputField type="password" placeholder="New password" />
                </FormItem>

                <FormItem
                    label="Confirm Password"
                    name="confirmPassword"
                    dependencies={['newPassword']}
                    rules={[
                        {
                            required: true,
                            message: "Confirm password is required",
                        },
                        ({ getFieldValue }) => ({
                            validator(_, value) {
                                if (!value || getFieldValue('newPassword') === value) {
                                    return Promise.resolve();
                                }
                                return Promise.reject(new Error('The new password that you entered do not match!'));
                            },
                        }),
                    ]}
                >
                    <InputField type="password" placeholder="Confirm new password" />
                </FormItem>

                <Button
                    type="submit"
                    isLoading={status === "pending"}
                >
                    Change Password
                </Button>
            </Form>
        </div>
    )
}

export default ChangePasswordContainer