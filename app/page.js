import Students from "./components/Students";


async function fetchStudentData() {
    try {
        const studentsRes = await fetch('https://jsonplaceholder.typicode.com/users', { 
            next: { 
                revalidate: 60 
            } 
        }); 
        const students = await studentsRes.json();
        
        const studentList = students.map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email,
            city: user.address.city,
        }));
        
        return studentList;
    } catch (error) {
        console.error('Error fetching students:', error);
        return [];
    }
}

async function fetchPostData() {
    try {
        const postsRes = await fetch('https://jsonplaceholder.typicode.com/posts', { 
            cache: 'no-store' 
        });
        const posts = await postsRes.json();

        const recentPosts = posts.slice(0, 10).map((post) => ({
            id: post.id,
            title: post.title,
            body: post.body,
            userId: post.userId,
        }));

        return recentPosts;
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
}

export default async function Home() { 
    const studentList = await fetchStudentData();
    const recentPosts = await fetchPostData();

    return (
        <Students studentList={studentList} recentPosts={recentPosts} />
    );
}