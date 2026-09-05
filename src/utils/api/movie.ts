import { http } from './index';
const basePrefix = '';
export const getSeatsByShowId = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-sysagent/panhe/movie/show-seats`,
    ...data,
  });
};

export const moviePayment = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-sysagent/panhe/movie/payment/init`,
    ...data,
  });
};

export const movieOrderList = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-sysagent/panhe/movie/order/list`,
    ...data,
  });
};

export const movieOrderDetail = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-sysagent/panhe/movie/order/detail`,
    ...data,
  });
};
