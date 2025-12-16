# UserApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**userControllerAddSet**](#usercontrolleraddset) | **POST** /api/user/{id}/sets/{setId} | |
|[**userControllerAddToWishlist**](#usercontrolleraddtowishlist) | **POST** /api/user/{id}/wishlist/{setId} | |
|[**userControllerClearWishlist**](#usercontrollerclearwishlist) | **DELETE** /api/user/{id}/wishlist | |
|[**userControllerCreateCustomSet**](#usercontrollercreatecustomset) | **POST** /api/user/{id}/custom-sets | |
|[**userControllerDeleteCustomSet**](#usercontrollerdeletecustomset) | **DELETE** /api/user/{id}/custom-sets/{setId} | |
|[**userControllerDeleteUserById**](#usercontrollerdeleteuserbyid) | **DELETE** /api/user/{id} | |
|[**userControllerGetAllUsers**](#usercontrollergetallusers) | **GET** /api/user | |
|[**userControllerGetCustomSets**](#usercontrollergetcustomsets) | **GET** /api/user/{id}/custom-sets | |
|[**userControllerGetSetVanUser**](#usercontrollergetsetvanuser) | **GET** /api/user/{id}/setsVanUser | |
|[**userControllerGetSets**](#usercontrollergetsets) | **GET** /api/user/{id}/sets | |
|[**userControllerGetUserById**](#usercontrollergetuserbyid) | **GET** /api/user/{id} | |
|[**userControllerGetWishlist**](#usercontrollergetwishlist) | **GET** /api/user/{id}/wishlist | |
|[**userControllerRegisterUser**](#usercontrollerregisteruser) | **POST** /api/user | |
|[**userControllerRemoveFromWishlist**](#usercontrollerremovefromwishlist) | **DELETE** /api/user/{id}/wishlist/{setId} | |
|[**userControllerRemoveSet**](#usercontrollerremoveset) | **DELETE** /api/user/{id}/sets/{setId} | |
|[**userControllerSignIn**](#usercontrollersignin) | **POST** /api/user/login | |
|[**userControllerUpdateCustomSet**](#usercontrollerupdatecustomset) | **PATCH** /api/user/{id}/custom-sets/{setId} | |

# **userControllerAddSet**
> SetResponseDto userControllerAddSet()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)
let setId: string; // (default to undefined)

const { status, data } = await apiInstance.userControllerAddSet(
    id,
    setId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|
| **setId** | [**string**] |  | defaults to undefined|


### Return type

**SetResponseDto**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Voegt een set toe aan user |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerAddToWishlist**
> SetResponseDto userControllerAddToWishlist()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)
let setId: string; // (default to undefined)

const { status, data } = await apiInstance.userControllerAddToWishlist(
    id,
    setId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|
| **setId** | [**string**] |  | defaults to undefined|


### Return type

**SetResponseDto**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Voegt een set toe aan wishlist |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerClearWishlist**
> userControllerClearWishlist()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.userControllerClearWishlist(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Clear wishlist |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerCreateCustomSet**
> SetResponseDto userControllerCreateCustomSet(body)


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)
let body: object; //

const { status, data } = await apiInstance.userControllerCreateCustomSet(
    id,
    body
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **body** | **object**|  | |
| **id** | [**string**] |  | defaults to undefined|


### Return type

**SetResponseDto**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Create custom set |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerDeleteCustomSet**
> userControllerDeleteCustomSet()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)
let setId: string; // (default to undefined)

const { status, data } = await apiInstance.userControllerDeleteCustomSet(
    id,
    setId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|
| **setId** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Delete custom set |  -  |
|**401** | Unauthorized |  -  |
|**404** | Set/user niet gevonden |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerDeleteUserById**
> userControllerDeleteUserById()


### Example

```typescript
import {
    UserApi,
    Configuration,
    UserControllerGetUserByIdIdParameter
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: UserControllerGetUserByIdIdParameter; //User ID of \"me\" (default to undefined)

const { status, data } = await apiInstance.userControllerDeleteUserById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | **UserControllerGetUserByIdIdParameter** | User ID of \&quot;me\&quot; | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Delete user |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerGetAllUsers**
> Array<UserListResponseDto> userControllerGetAllUsers()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

const { status, data } = await apiInstance.userControllerGetAllUsers();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<UserListResponseDto>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Get alle users |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerGetCustomSets**
> Array<SetResponseDto> userControllerGetCustomSets()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.userControllerGetCustomSets(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**Array<SetResponseDto>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Get custom sets |  -  |
|**401** | Unauthorized |  -  |
|**404** | User niet gevonden |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerGetSetVanUser**
> Array<SetResponseDto> userControllerGetSetVanUser()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.userControllerGetSetVanUser(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**Array<SetResponseDto>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Get set van gebruiker volgens ID |  -  |
|**401** | Unauthorized - je moet ingelogd zijn |  -  |
|**404** | Set niet gevonden |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerGetSets**
> Array<SetResponseDto> userControllerGetSets()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.userControllerGetSets(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**Array<SetResponseDto>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Get alle sets van user |  -  |
|**401** | Unauthorized |  -  |
|**404** | User niet gevonden |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerGetUserById**
> UserResponseDto userControllerGetUserById()


### Example

```typescript
import {
    UserApi,
    Configuration,
    UserControllerGetUserByIdIdParameter
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: UserControllerGetUserByIdIdParameter; //User ID of \"me\" (default to undefined)

const { status, data } = await apiInstance.userControllerGetUserById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | **UserControllerGetUserByIdIdParameter** | User ID of \&quot;me\&quot; | defaults to undefined|


### Return type

**UserResponseDto**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Get user volgens ID |  -  |
|**401** | Unauthorized - je moet ingelogd zijn |  -  |
|**404** | User niet gevonden |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerGetWishlist**
> Array<SetResponseDto> userControllerGetWishlist()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; //User ID of \"me\" (default to undefined)

const { status, data } = await apiInstance.userControllerGetWishlist(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | User ID of \&quot;me\&quot; | defaults to undefined|


### Return type

**Array<SetResponseDto>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Get wishlist |  -  |
|**401** | Unauthorized |  -  |
|**404** | User niet gevonden |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerRegisterUser**
> LoginResponseDto userControllerRegisterUser(registerUserRequestDto)


### Example

```typescript
import {
    UserApi,
    Configuration,
    RegisterUserRequestDto
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let registerUserRequestDto: RegisterUserRequestDto; //

const { status, data } = await apiInstance.userControllerRegisterUser(
    registerUserRequestDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **registerUserRequestDto** | **RegisterUserRequestDto**|  | |


### Return type

**LoginResponseDto**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Register user |  -  |
|**400** | Ongeldige invoerdata |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerRemoveFromWishlist**
> userControllerRemoveFromWishlist()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)
let setId: string; // (default to undefined)

const { status, data } = await apiInstance.userControllerRemoveFromWishlist(
    id,
    setId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|
| **setId** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Remove set from wishlist |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerRemoveSet**
> userControllerRemoveSet()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)
let setId: string; // (default to undefined)

const { status, data } = await apiInstance.userControllerRemoveSet(
    id,
    setId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|
| **setId** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Delete set |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerSignIn**
> LoginResponseDto userControllerSignIn(loginRequestDto)


### Example

```typescript
import {
    UserApi,
    Configuration,
    LoginRequestDto
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let loginRequestDto: LoginRequestDto; //

const { status, data } = await apiInstance.userControllerSignIn(
    loginRequestDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **loginRequestDto** | **LoginRequestDto**|  | |


### Return type

**LoginResponseDto**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Login |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **userControllerUpdateCustomSet**
> SetResponseDto userControllerUpdateCustomSet(body)


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

let id: string; // (default to undefined)
let setId: string; // (default to undefined)
let body: object; //

const { status, data } = await apiInstance.userControllerUpdateCustomSet(
    id,
    setId,
    body
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **body** | **object**|  | |
| **id** | [**string**] |  | defaults to undefined|
| **setId** | [**string**] |  | defaults to undefined|


### Return type

**SetResponseDto**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Update custom set |  -  |
|**401** | Unauthorized |  -  |
|**404** | Set/user niet gevonden |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

