# SetsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**setControllerCreateSet**](#setcontrollercreateset) | **POST** /api/sets | |
|[**setControllerDeleteById**](#setcontrollerdeletebyid) | **DELETE** /api/sets/{id} | |
|[**setControllerGetSetById**](#setcontrollergetsetbyid) | **GET** /api/sets/{id} | |

# **setControllerCreateSet**
> SetResponseDto setControllerCreateSet(createSetRequestDto)


### Example

```typescript
import {
    SetsApi,
    Configuration,
    CreateSetRequestDto
} from './api';

const configuration = new Configuration();
const apiInstance = new SetsApi(configuration);

let createSetRequestDto: CreateSetRequestDto; //

const { status, data } = await apiInstance.setControllerCreateSet(
    createSetRequestDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createSetRequestDto** | **CreateSetRequestDto**|  | |


### Return type

**SetResponseDto**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Create set |  -  |
|**400** | Ongeldige invoerdata |  -  |
|**401** | Unauthorized - you need to be signed in |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **setControllerDeleteById**
> setControllerDeleteById()


### Example

```typescript
import {
    SetsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SetsApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.setControllerDeleteById(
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

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Delete set |  -  |
|**401** | Unauthorized - you need to be signed in |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **setControllerGetSetById**
> SetResponseDto setControllerGetSetById()


### Example

```typescript
import {
    SetsApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SetsApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.setControllerGetSetById(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**SetResponseDto**

### Authorization

[bearer](../README.md#bearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Get set volgens ID |  -  |
|**401** | Unauthorized - je moet ingelogd zijn |  -  |
|**404** | Set niet gevonden |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

