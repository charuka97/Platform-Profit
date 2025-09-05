/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC } from 'react'
import { useFetchPackages } from '../hooks';
import { IPricingPlanModel } from '../model/package.model';

const PricingContainer: FC = () => {

    const { data, isFetching } = useFetchPackages();

    return (
        <div className="container my-10 mx-auto">

            <h2 className="text-center mb-10">Pricing Packages</h2>

            <div className="grid lg:grid-cols-3 gap-5">
                {isFetching ? (
                    <>Loading....</>
                ) : (
                    <>
                        {data && data.map((pricingPackage: IPricingPlanModel, key: number) => {
                            return (
                                <div key={key} className="bg-white rounded-lg p-5">
                                    <h3 className="text-center font-medium">{pricingPackage.name}</h3>
                                    <p className="text-center">{pricingPackage.description}</p>
                                    <p className="text-center">{pricingPackage.coins}/coins</p>
                                    <p className="text-center">${pricingPackage.monthlyCharge}/month</p>
                                </div>
                            )
                        })}
                    </>
                )}
            </div>
        </div>
    )
}

export default PricingContainer