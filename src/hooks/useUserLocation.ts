import { useCallback } from 'react';
import { Dialog as MobileDialog } from 'antd-mobile';
import { useDSBridge } from '@/hooks/useDSBridge';
import { locationRegeo } from '@/utils/api/amap';
import { PERMISSIONS, PERMISSIONS_NAME_MAP } from '@/utils/dsbridge';

export interface IUserLocation {
  province: string;
  district: string;
  longitude: string;
  latitude: string;
}

export const useUserLocation = () => {
  const { requestLocationPermission, getLocation, setPermission } = useDSBridge();

  const getUserLocation = useCallback(
    async ({ denyCallback, onPurpose = false }): Promise<IUserLocation | null> => {
      const permissionStatus = sessionStorage.getItem(`permission-${PERMISSIONS.LOCATION}`);
      if (permissionStatus === 'cancel' && !onPurpose) {
        return null;
      }
      try {
        const result = await requestLocationPermission(false);

        if (result.granted) {
          const location = await getLocation();
          if (location.longitude && location.latitude) {
            const res = await locationRegeo({
              params: { location: `${location.longitude.toFixed(6)},${location.latitude.toFixed(6)}` },
            });
            const { province, district } = res?.data?.regeocode?.addressComponent || {};
            const userLocation: IUserLocation = {
              province,
              district,
              longitude: location.longitude.toFixed(6),
              latitude: location.latitude.toFixed(6),
            };
            localStorage.setItem('OmniUserLocation', JSON.stringify(userLocation));

            console.log('用户地理信息', userLocation);
            return userLocation;
          } else {
            console.error('获取地理位置失败-0-0');
            return null;
          }
        } else {
          denyCallback && denyCallback(result.permission);
          console.log('用户拒绝了地理位置权限请求');
          return null;
        }
      } catch (error) {
        console.error('获取地理位置请求失败:', error);
        return null;
      }
    },
    [requestLocationPermission, getLocation],
  );

  return {
    getUserLocation,
  };
};
