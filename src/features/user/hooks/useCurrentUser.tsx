import { useEffect } from 'react';
import { useStore } from 'react-redux';

import shouldLoad from 'core/caching/shouldLoad';
import type { RootState } from 'core/store';
import useServerSide from 'core/useServerSide';
import { ZetkinUser } from 'utils/types/zetkin';
import { useApiClient, useAppSelector } from 'core/hooks';
import { userLoad, userLoaded } from '../store';

const useCurrentUser = () => {
  const apiClient = useApiClient();
  const store = useStore<RootState>();
  const userItem = useAppSelector((state) => state.user.userItem);
  const isServer = useServerSide();

  useEffect(() => {
    if (isServer || !shouldLoad(store.getState().user.userItem)) {
      return;
    }

    store.dispatch(userLoad());
    apiClient.get<ZetkinUser>(`/api/users/me`).then((user) => {
      store.dispatch(userLoaded(user));
    });
  });

  return isServer ? null : userItem.data;
};

export default useCurrentUser;
