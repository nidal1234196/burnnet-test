import { server } from "@/lib/url";

const hosts = [
  {
    host: 'server',
    value: server
  }
];

type API =
  | '/api/create'
  | 'post/auth/emaill'
  | '/auth/reset-password'
  | 'post/auth/addpassword'
  | 'post/auth/check-email'
  | 'get/role/all'
  | 'post/role/create'
  | 'post/auth/addpassword'
  | 'post/role/checker'
  | 'delete/role/single'
  | 'delete/course/selected'
  | 'delete/user/single'
  | 'post/role/edit'
  | 'post/builder/create'
  | 'post/builder/update'
  | 'post/uploader/upload'
  | 'post/user/create'
  | 'post/user/edit'
  | "post/user/delete"
  | 'post/course/create'
  | 'post/course/update'
  | 'post/course/delete'
  | 'post/course/lessons'
  | 'post/images/upload'
  | 'post/user/profile/update'
  | 'post/user/profile/password'
  | 'post/course/students'
  | 'get/uploader/uploads'
  | 'post/journal/add'
  | 'delete/uploader/uploads'
  | 'get/uploader/video'
  | 'get/uploader/image'
  | 'post/update'
  | "post/auth/email"
  | "post/auth/verification"
  | "post/auth/clean"
  | "post/auth/verify"
  | "post/auth/createUser"
  | "post/auth/signup"
  | 'post/user/reset-password'
  | 'get/user/all'
  | 'get/user/selected'
  | 'get/user/course_list'
  | 'get/courses/all'
  | 'get/courses/selected'
  | 'get/journal'
  | 'get/page/selected';

;

async function Fetch({
  body,
  api,
  host,
  method,
  loading,
  params = '',
  formData = false
}: {
  body?: any | any[];
  api: API;
  host: 'server';
  method: 'POST' | 'GET' | 'PUT' | 'DELETE';
  loading?: (v: boolean) => void;
  params?: string;
  formData?: boolean;
}) {
  try {
    loading && loading(true);
    const selectedHost = hosts.find((item) => item.host === host);
    if (!selectedHost) throw new Error(`Host "${host}" not found`);

    const options: RequestInit = {
      method,
      cache: 'no-store',
      headers: formData ? undefined : { 'Content-Type': 'application/json' },
      body: method !== 'GET' ? (formData ? body : JSON.stringify(body)) : undefined,
    };

    const response = await fetch(
      `${selectedHost.value}/api/${api}${params ? "?" + params : ""}`,
      options
    );

    return await response.json();
  } finally {
    loading && loading(false);
  }
}

export { Fetch };
