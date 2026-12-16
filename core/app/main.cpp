#include "a01/sphere_core.hpp"
#include <iostream>
int main(int argc,char** argv){
 a01::SphereCore core;
 if(argc>1){const auto r=core.dispatch(argv[1]);std::cout<<(r.accepted?"OK: ":"ERROR: ")<<r.message<<'\n';return r.accepted?0:2;}
 std::cout<<"EVA SPHERE A-01 / C++ CORE "<<core.snapshot().version<<'\n';
 std::cout<<core.dispatch("status").message<<'\n'<<core.dispatch("modules").message<<'\n';
 std::cout<<"Use: a01_console \"view:section\" | status | modules | help\n"; return 0;
}
