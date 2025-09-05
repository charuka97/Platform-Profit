/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { Form } from 'antd';
import { constants } from '@utils/constants';
import { FC, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom';
import { Button, FormItem, InputField, SelectField } from '@components/ui';

const SearchFilter: FC = () => {

    const [form] = Form.useForm();
    const [searchParams, setSearchParams] = useSearchParams();

    const onFinish = (values: any) => {

        const params = new URLSearchParams([]);
        
        if(values.keyword) params.set('keyword', values.keyword);

        if(values.minPrice) params.set('minPrice', values.minPrice);
        
        if(values.maxPrice)  params.set('maxPrice', values.maxPrice);
        
        if(values.site) params.set('site', values.site);
        
        setSearchParams(Object.assign(Object.fromEntries(searchParams.entries()), Object.fromEntries(params.entries())));
    }

    const onClear = () => {
        form.resetFields();
        setSearchParams(undefined);
    }

    useEffect(() => {
        if (searchParams) {
            form.setFieldsValue({
                keyword: searchParams.get("keyword"),
                minPrice: searchParams.get("minPrice"),
                maxPrice: searchParams.get("maxPrice"),
                site: searchParams.get("site"),
            });
        } else {
            form.resetFields();
        }
    }, [form, searchParams]);

    return (
        <Form
            form={form}
            onFinish={onFinish}
            className="flex flex-col gap-5"
        >
            <FormItem name="keyword">
                <InputField placeholder="Keyword" />
            </FormItem>

            <FormItem name="minPrice">
                <InputField placeholder="Min Price" />
            </FormItem>

            <FormItem name="maxPrice">
                <InputField placeholder="Max Price" />
            </FormItem>

            <FormItem name="site">
                <SelectField
                    placeholder="Select the Platform"
                    options={[
                        {
                            label: constants.COMPANY.ALL,
                            value: constants.COMPANY.ALL
                        },
                        {
                            label: constants.COMPANY.AMAZON,
                            value: constants.COMPANY.AMAZON,
                        },
                        {
                            label: constants.COMPANY.EBAY,
                            value: constants.COMPANY.EBAY,
                        },
                        {
                            label: constants.COMPANY.ALIBABA,
                            value: constants.COMPANY.ALIBABA,
                        },
                    ]}
                />
            </FormItem>

            <Button
                variant={"primary"}
                type="submit">
                Search
            </Button>

            {searchParams.size ? (
                <Button
                    variant="secondary"
                    type="button"
                    onClick={onClear}>
                    Reset
                </Button>
            ) : <></>}
        </Form>
    )
}

export default SearchFilter