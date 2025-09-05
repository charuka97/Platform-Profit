/*
 *   Copyright (c) 2024 Dilshan Ramesh
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC } from 'react'
import { Input } from 'antd';
import { twMerge } from 'tailwind-merge';
import { TextAreaProps } from 'antd/lib/input';

const TextAreaField: FC<TextAreaProps> = ({ className, ...props }) => {

    const { TextArea } = Input;

    return (
        <TextArea
            {...props}
            rows={4}
            className={twMerge("border-gray-200 rounded-md h-full w-full py-1.5", className)}
        />
    )
}

export default TextAreaField